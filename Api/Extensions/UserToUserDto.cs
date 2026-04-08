using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Api.Dtos;
using Api.Entities;
using Api.Interfaces;

namespace Api.Extensions
{
    public static class UserToUserDto
    {
        public static UserDto ToUserDto(this AppUser user,ITokenService tokenService)
        {
          return new UserDto
          {
            Id=user.Id,
              DisplayName=user.DisplayName,
              Email=user.Email,
              ImageUrl="",
              Token=tokenService.CreateAccesToken(user)
          }   ;
        }
    }
}