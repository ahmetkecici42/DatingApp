using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Api.Data;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AppUsersController(MyContext context) : ControllerBase
    {
         [HttpGet]
         public async Task<IActionResult> GetAll()
        {
            var users=await context.AppUsers.ToListAsync();
            return Ok( users);
        }
        [HttpGet("{id}")]
        public  async Task<IActionResult> GetById(int id)
        {
            var user= await context.AppUsers.FindAsync(id);
            if (user==null) {return NotFound();}

            return Ok(user);
        }
    }
}