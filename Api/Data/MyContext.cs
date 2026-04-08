using System;
using System.Collections.Generic;
using System.Linq;
using System.Security.Cryptography;
using System.Text;
using System.Threading.Tasks;
using Api.Entities;
using Microsoft.EntityFrameworkCore;

namespace Api.Data
{
    public class MyContext(DbContextOptions<MyContext> options):DbContext(options)
    {
        
        public DbSet<AppUser> AppUsers { get; set; }

    }
}