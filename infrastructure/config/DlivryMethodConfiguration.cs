using System;
using core.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace infrastructure.config;

public class DlivryMethodConfiguration: IEntityTypeConfiguration<DeliveryMethod>
{

    public void Configure(EntityTypeBuilder<DeliveryMethod> builder)
    {
        builder.Property(p => p.Price).HasPrecision(18, 2);
    }
}
