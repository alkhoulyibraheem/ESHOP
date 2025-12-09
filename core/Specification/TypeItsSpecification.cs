using core.Entities;

namespace core.Specification;

public class TypeItsSpecification : BaseSpecification<Product, string>
{
    public TypeItsSpecification(){
        AddSelect(p => p.Type);
        AddDistinct();
    }

}
