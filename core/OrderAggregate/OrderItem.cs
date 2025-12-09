using System;

namespace core.OrderAggregate;

public class OrderItem
{
    public int Id { get; set; }
    public ProductItemOrder ItemOrder { get; set; } = null!;
    public decimal Price { get; set; }
    public int Quantity { get; set; }

}
