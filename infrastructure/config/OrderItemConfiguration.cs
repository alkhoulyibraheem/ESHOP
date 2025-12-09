using System;
using core.OrderAggregate;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata;

namespace infrastructure.config;

public class OrderItemConfiguration : IEntityTypeConfiguration<OrderItem>
{
    public void Configure(Microsoft.EntityFrameworkCore.Metadata.Builders.EntityTypeBuilder<OrderItem> builder)
    {
        builder.Property(p => p.Price).HasColumnType("decimal(18,2)");
        builder.OwnsOne(o => o.ItemOrder, o => o.WithOwner());
    }
}
