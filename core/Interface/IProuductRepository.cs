using core.Entities;

namespace core.Interface;

public interface IProuductRepository
{
    Task<IReadOnlyList<Product>> GetProductsAsync(string? Brand , string? Type , string? Sort);
    Task<Product?> GetProductByIdAsync(int id);
    Task<IReadOnlyList<string>> GetProductTypesAsync();
    Task<IReadOnlyList<string>> GetProductBrandsAsync();

    void AddProduct(Product product);
    void UpdateProduct(Product product);
    void DeleteProduct(Product product);
    bool ProductExists(int id);
    Task<bool> SaveChangesAsync();
    
}
