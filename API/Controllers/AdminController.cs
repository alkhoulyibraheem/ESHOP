using System;
using API.DTOs;
using API.Extantions;
using core.Interface;
using core.OrderAggregate;
using core.Specification;
using infrastructure.Servieces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers;
[Authorize(Roles = "admin")]
public class AdminController(IUnitOfWork Unit) : BaseAPIController
{

    
    [HttpGet("orders")]
    public async Task<ActionResult<IReadOnlyList<Order>>> GetOrders([FromQuery] OrderSpecParams specParams)
    {
        var spec = new OrderSpecification(specParams);
        return await createPagination(Unit.Repository<Order>(), spec, specParams.PageSize, specParams.PageIndex);
    }

    [HttpGet("orders/{id:int}")]
    public async Task<ActionResult<Order>> GetOrders(int id)
    {
        var spec = new OrderSpecification(id);
        var Order = await Unit.Repository<Order>().GetEntityWithSpec(spec);
        if (Order == null) return BadRequest("Order not found");
        return Order;

    }
    
    [HttpPost("orders/refund/{id:int}")]
    public async Task<ActionResult<OrderDTO>> RefundOrder(int id)
    {
        var spec = new OrderSpecification(id);

        var order = await Unit.Repository<Order>().GetEntityWithSpec(spec);

        if (order == null) return BadRequest("No order with that id");

        if (order.Status == OrderStutas.Pending)
            return BadRequest("Payment not received for this order");

        var result = await PaymentServiec.RefundPayment(order.PaymentIntentId);

        if (result == "succeeded")
        {
            order.Status = OrderStutas.Refunded;

            await Unit.Complete();

            return order.ToDto();
        }

        return BadRequest("Problem refunding order");
    }

}
