using API.MiddleWares;
using core.Entities;
using core.Interface;
using infrastructure.Data;
using infrastructure.Servieces;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using StackExchange.Redis;

var builder = WebApplication.CreateBuilder(args);//dotnet run --urls http://localhost:5000

// Add services to the container.

builder.Services.AddControllers();
builder.Services.AddDbContext<ApplicationDbContex>(options =>
options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));
builder.Services.AddScoped<IProuductRepository, ProductRepository>();
builder.Services.AddScoped(typeof(IGenericRepository<>), typeof(GenericRepository<>));
builder.Services.AddScoped<IUnitOfWork, UnitOfWork>();
builder.Services.AddCors();
builder.Services.AddSingleton<IConnectionMultiplexer>(sp =>
{
    var config = builder.Configuration.GetSection("Redis:Connection").Value;
    if (string.IsNullOrEmpty(config)) throw new Exception("Redis connection string not found");

    return ConnectionMultiplexer.Connect(config);
});
builder.Services.AddSingleton<IShopServiec, ShopServiec>();
builder.Services.AddAuthorization();
builder.Services.AddIdentityApiEndpoints<AppUser>().AddRoles<IdentityRole>().
AddEntityFrameworkStores<ApplicationDbContex>();
builder.Services.AddScoped<IPaymentServiec, PaymentServiec>();
builder.Services.AddScoped<ICouponSer, CouponSer>();

var app = builder.Build();

// Configure the HTTP request pipeline.
app.UseMiddleware<ExceptionMiddleware>();
app.UseCors(builder => builder.AllowAnyHeader().AllowAnyMethod().AllowCredentials().WithOrigins("https://localhost:4200"));
app.MapControllers();
app.UseAuthentication();
app.UseAuthorization();
 

try
{
    using var scope = app.Services.CreateScope();
    var context = scope.ServiceProvider.GetRequiredService<ApplicationDbContex>();
    var UserManger = scope.ServiceProvider.GetRequiredService<UserManager<AppUser>>();
    await context.Database.MigrateAsync();
    await DataSeeder.SeedAsync(context ,UserManger );
}
catch (Exception ex) 
{
    Console.WriteLine(ex);
    throw;
}

app.Run();
