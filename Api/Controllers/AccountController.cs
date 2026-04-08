using System.Security.Cryptography;
using System.Text;
using Api.Data;
using Api.Dtos;
using Api.Entities;
using Api.Extensions;
using Api.Interfaces;
using Microsoft.AspNetCore.Identity.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Api.Controllers
{
   
    public class AccountController(MyContext context,ITokenService tokenService) : BaseApiController
    {
        [HttpPost("register")]
        public async Task<IActionResult> Register(RegisterDto registerDto)
        {
            var hmac=new HMACSHA512();
            var user=new AppUser
            {
              DisplayName=registerDto.Username,
              Email=registerDto.Email,
              PasswordSalt=hmac.Key,
              PasswordHash=hmac.ComputeHash(Encoding.UTF8.GetBytes(registerDto.Password))  
            };
          context.AppUsers.Add(user);
          await context.SaveChangesAsync();
          
            return Ok(user.ToUserDto(tokenService));
        }
        [HttpPost("login")]
        public async  Task<ActionResult<UserDto>> Login(LoginDto loginDto)
        {
            var user =await context.AppUsers.FirstOrDefaultAsync(x=>x.Email==loginDto.Email);
            if (user==null) return NotFound();
                 
             var hmac=new HMACSHA512(user.PasswordSalt);
             var hashedPassword=hmac.ComputeHash(Encoding.UTF8.GetBytes(loginDto.Password));    
            for (int i=0; i < user.PasswordHash.Length; i++)
            {
                if (user.PasswordHash[i]!=hashedPassword[i])
                {
                    return NotFound();
                }
            }
            return new UserDto
            {
                Id=user.Id,
                DisplayName=user.DisplayName,
                Email=user.Email,
                Token=tokenService.CreateAccesToken(user)
            };
        }

    }
}