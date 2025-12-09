using System;
using core.Entities;
using core.Interface;
using core.OrderAggregate;
using core.Specification;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Stripe;

namespace API.Controllers;

public class PaymentController(
    IPaymentServiec paymentServiec,
    IUnitOfWork unit,
    IConfiguration config) : BaseAPIController
{
    private readonly string _whSecret = config["StripeSettings:WhSecret"]!;
    [Authorize]
    [HttpPost("{cartId}")]
    public async Task<ActionResult<ShoppingCart?>> CreateOrUpdatePaymentIntent(string cartId)
    {
        var cart = await paymentServiec.CreateOrUpdatePaymentIntent(cartId);
        if (cart == null) return BadRequest(new ProblemDetails { Title = "Problem with your cart" });
        return cart;
    }
    [HttpGet("delivery-Methods")]
    public async Task<ActionResult<IReadOnlyList<DeliveryMethod>>> GetDeliveryMethods()
    {
        return Ok(await unit.Repository<DeliveryMethod>().GetAllAsync());
    }
}
