using System;
using core.OrderAggregate;

namespace core.Specification;

public class OrderSpecification : BaseSpecification<Order>
{
    public OrderSpecification(string Email) : base(o => o.BuyerEmail == Email)
    {
        Includes.Add(o => o.DeliveryMethod);
        Includes.Add(o => o.OrderItems);
        AddOrderByDescending(o => o.OrderDate);

    }
    public OrderSpecification(int id, string email) : base(o => o.Id == id && o.BuyerEmail == email)
    {
        Includes.Add(o => o.DeliveryMethod);
        Includes.Add(o => o.OrderItems);
        AddOrderByDescending(o => o.OrderDate);
    }
    public OrderSpecification(OrderSpecParams specParams) : base(o =>
       string.IsNullOrEmpty(specParams.Status) || o.Status == ParseStatus(specParams.Status)
   )
    {
        Includes.Add(o => o.DeliveryMethod);
        Includes.Add(o => o.OrderItems);
        ApplyPaging(specParams.PageSize * (specParams.PageIndex - 1), specParams.PageSize);
        AddOrderByDescending(o => o.OrderDate);
    }

    public OrderSpecification(int id) : base(o => o.Id == id)
    {
        Includes.Add(o => o.DeliveryMethod);
        Includes.Add(o => o.OrderItems);
    }

    private static OrderStutas? ParseStatus(string status)
    {
        if (Enum.TryParse<OrderStutas>(status, true, out var result)) return result;
        return null;
    }

}
