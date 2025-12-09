using System;

namespace core.OrderAggregate;

public class PaymentSummry
{
    public int Last4 { get; set; }
    public required string Brand { get; set; }
    public int ExpMonth { get; set; }
    public int ExpYear { get; set; }

}
