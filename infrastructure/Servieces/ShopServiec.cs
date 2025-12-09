using System.Text.Json;
using core.Entities;
using core.Interface;
using StackExchange.Redis;

namespace infrastructure.Servieces;

public class ShopServiec(IConnectionMultiplexer redis) : IShopServiec
{
    private readonly IDatabase _database = redis.GetDatabase();
    public async Task<bool> DeleteCartAsync(string Kay)
    {
        return await _database.KeyDeleteAsync(Kay);
    }

    public async Task<ShoppingCart?> GetCartAsync(string Kay)
    {
        var data = await _database.StringGetAsync(Kay);
        return data.IsNullOrEmpty ? null : JsonSerializer.Deserialize<ShoppingCart>(data!);
    }

    public async Task<ShoppingCart?> SetCartAsync(ShoppingCart cart)
    {
        var created = await _database.StringSetAsync(cart.Id, JsonSerializer.Serialize(cart)
        , TimeSpan.FromDays(30));
        if (!created) return null;
        return await GetCartAsync(cart.Id);
    }
}
