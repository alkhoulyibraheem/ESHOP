using System;
using System.ComponentModel.DataAnnotations;
using core.OrderAggregate;
using Stripe;

namespace API.DTOs;

public class OrderForCreateDTO
{
    [Required]
    public string CartId { get; set; } = string.Empty;
    [Required]
    public int DeliveryMethodId { get; set; }
    [Required]
    public ShippingAddress shippingAddress { get; set; } = null!;
    [Required]
    public PaymentSummry paymentSummry { get; set; } = null!;
    public Decimal Discount { get; set; }
}
