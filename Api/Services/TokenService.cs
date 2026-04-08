using System;
using System.Collections.Generic;
using System.IdentityModel.Tokens.Jwt;
using System.Linq;
using System.Security.Claims;
using System.Text;
using System.Threading.Tasks;
using Api.Entities;
using Api.Interfaces;
using Microsoft.IdentityModel.Tokens;

namespace Api.Services
{
    public class TokenService (IConfiguration config): ITokenService
    {
        public string CreateAccesToken(AppUser user)
        {
            var tokenKey=config["TokenKey"]??throw new Exception("Token Key Can not be null");
            if (tokenKey.Length<64) throw new Exception();

            var key=new SymmetricSecurityKey(Encoding.UTF8.GetBytes(tokenKey));

            var claims= new List<Claim>
            {
              new Claim(ClaimTypes.NameIdentifier,user.Id.ToString()), 
              new Claim(ClaimTypes.Email,user.Email),

            };
            var creds=new SigningCredentials(key,SecurityAlgorithms.HmacSha512);
            var tokenDescriptor=new SecurityTokenDescriptor
            {
              Subject=new ClaimsIdentity(claims),
              Expires=DateTime.Now.AddDays(7),
              SigningCredentials=creds  
            };
            var tokenHandler= new JwtSecurityTokenHandler();
            var token=tokenHandler.CreateToken(tokenDescriptor);
            return tokenHandler.WriteToken(token);
        }
    }
}