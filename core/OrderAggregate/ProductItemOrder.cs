using System;

namespace core.OrderAggregate;

public class ProductItemOrder
{
    public int productId { get; set; }
    public required string productName { get; set; }
    public required string productURL { get; set; }


}
