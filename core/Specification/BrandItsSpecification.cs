using core.Entities;

namespace core.Specification;

public class BrandItsSpecification : BaseSpecification<Product,string>
{
    public BrandItsSpecification(){
        AddSelect(p => p.Brand);
        AddDistinct();
    }
}
