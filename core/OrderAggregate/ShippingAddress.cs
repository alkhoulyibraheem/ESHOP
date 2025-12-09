using System;

namespace core.OrderAggregate;

public class ShippingAddress
{
    public required string Name { get; set; }
    public required string Line1 { get; set; }
    public string? Line2 { get; set; }
    public required string city { get; set; }
    public required string country { get; set; }

}
