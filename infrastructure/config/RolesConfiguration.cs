using System;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace infrastructure.config;

public class RolesConfiguration : IEntityTypeConfiguration<IdentityRole>
{
    public void Configure(EntityTypeBuilder<IdentityRole> builder)
    {
        builder.HasData(
            new IdentityRole
            {
                Id = "1",
                Name = "admin",
                NormalizedName = "ADMIN",
                ConcurrencyStamp = "1",
            },

            new IdentityRole
            {
                Id = "2",
                Name = "modrator",
                NormalizedName = "MODRATOR",
                ConcurrencyStamp = "2",
            },

            new IdentityRole
            {
                Id = "3",
                Name = "member",
                NormalizedName = "MEMBER",
                ConcurrencyStamp = "3",

            }
        );
    }
}
