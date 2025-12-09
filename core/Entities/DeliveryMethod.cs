using System;

namespace core.Entities;

public class DeliveryMethod : BaseEntity
{
    public required string DeliveryTime { get; set; }
    public required decimal Price { get; set; }

}
