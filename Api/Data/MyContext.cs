using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Api.Entities;
using Microsoft.EntityFrameworkCore;

namespace Api.Data
{
    public class MyContext(DbContextOptions<MyContext> options):DbContext(options)
    {
        
        public DbSet<AppUser> AppUsers { get; set; }


        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            AppUser appUser=new AppUser
            {
                Id=1,
                Email="keciciahmet41@gmail.com",
              DisplayName="ahmetkecici41"  
            };
            AppUser appUser2=new AppUser
            {
                Id=2,
                Email="keciciahmet43@gmail.com",
              DisplayName="ahmetkecici43"  
            };
            AppUser appUser3=new AppUser
            {
                Id=3,
                Email="keciciahmet41@gmail.com",
              DisplayName="ahmetkecici42"  
            };
            modelBuilder.Entity<AppUser>().HasData(appUser,appUser2,appUser3);
        }
    }
}