using core.Entities;

namespace core.Interface;

public interface IShopServiec
{
    Task<ShoppingCart?> GetCartAsync(string Kay);
    Task<ShoppingCart?> SetCartAsync(ShoppingCart cart);
    Task<bool> DeleteCartAsync(string Kay);

}
