using System.Text.Json;
using core.Entities;
using Microsoft.AspNetCore.Identity;

namespace infrastructure.Data;

public static class DataSeeder 
{
    public static async Task SeedAsync(ApplicationDbContex context  , UserManager<AppUser> UserManger)
    {
        if(!UserManger.Users.Any( user => user.UserName == "admin@admin.com"))
        {
            var User = new AppUser
            {
                FirstName = "Ibraheem",
                LasttName = "Alkhouly",
                UserName = "admin@admin.com",
                Email = "admin@admin.com",

            };
            await UserManger.CreateAsync(User, "Heema$11");
            await UserManger.AddToRoleAsync(User, "admin");
        }
        if (!context.Products.Any())
        {
            var productsData = await File.ReadAllTextAsync("../infrastructure/Data/SeedData/products.json");
            var products = JsonSerializer.Deserialize<List<Product>>(productsData);
            if (products == null) return;
            context.Products.AddRange(products);
            await context.SaveChangesAsync();
        }
        if (!context.DeliveryMethods.Any())
        {
            
            var deliveryMethodsData = await File.ReadAllTextAsync("../infrastructure/Data/SeedData/delivery.json");
            var deliveryMethods = JsonSerializer.Deserialize<List<DeliveryMethod>>(deliveryMethodsData);
            if (deliveryMethods == null) return;
            context.DeliveryMethods.AddRange(deliveryMethods);
            await context.SaveChangesAsync();
        }
    }
            
}
