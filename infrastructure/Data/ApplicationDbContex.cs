using core.Entities;
using core.OrderAggregate;
using infrastructure.config;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace infrastructure.Data;

public class ApplicationDbContex(DbContextOptions<ApplicationDbContex> options) 
: IdentityDbContext<AppUser>(options)
{
    public required DbSet<Address> Addresses { get; set; }
    public required DbSet<Product> Products { get; set; }
    public required DbSet<DeliveryMethod> DeliveryMethods { get; set; }
    public required DbSet<Order> Orders { get; set; }
    public required DbSet<OrderItem> OrderItems { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(ProductConfiguration).Assembly);
    }
}
