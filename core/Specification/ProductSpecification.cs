using core.Entities;

namespace core.Specification;

public class ProductSpecification : BaseSpecification<Product>
{
    public ProductSpecification(
        ProductSpecParams productSpecParams) : base(
            p =>
                (string.IsNullOrEmpty(productSpecParams.Search) ||
                p.Name!.ToLower().Contains(productSpecParams.Search) ||
                p.ArabicName!.ToLower().Contains(productSpecParams.Search))&&
                (productSpecParams.Brands.Count == 0 || productSpecParams.Brands.Contains(p.Brand)) &&
                (productSpecParams.Types.Count == 0 || productSpecParams.Types.Contains(p.Type))
        )
    {
        ApplyPaging(productSpecParams.PageSize * (productSpecParams.PageIndex - 1)
        , productSpecParams.PageSize);
        
        
        switch (productSpecParams.Sort)
        {
            case "priceAsc":
                AddOrderBy(p => p.Price);
                break;
            case "priceDesc":
                AddOrderByDescending(p => p.Price);
                break;
            default:
                AddOrderBy(p => p.Name!);
                break;
        }
        
    }

}