using System;
using API.DTOs;
using API.Extantions;
using core.Entities;
using core.Interface;
using core.OrderAggregate;
using core.Specification;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers;

public class OrderController(IShopServiec cartService ,IUnitOfWork unit) : BaseAPIController
{
    [HttpPost]
    public async Task<ActionResult<Order>> CreateOrder(OrderForCreateDTO orderDTO)
    {
        var email = User.GetEmail();

        var cart = await cartService.GetCartAsync(orderDTO.CartId);

        if (cart == null) return BadRequest("Cart not found");

        if (cart.PaymentIntentId == null) return BadRequest("No payment intent for this order");

        var items = new List<OrderItem>();

        foreach (var item in cart.Items)
        {
            var productItem = await unit.Repository<Product>().GetByIdAsync(item.Id);

            if (productItem == null) return BadRequest("Problem with the order");

            var itemOrdered = new ProductItemOrder
            {
                productId = item.Id,
                productName = item.Name,
                productURL = item.PictureUrl
            };

            var orderItem = new OrderItem
            {
                ItemOrder = itemOrdered,
                Price = productItem.Price,
                Quantity = item.Quantity
            };
            items.Add(orderItem);
        }

        var deliveryMethod = await unit.Repository<DeliveryMethod>().GetByIdAsync(orderDTO.DeliveryMethodId);

        if (deliveryMethod == null) return BadRequest("No delivery method selected");

        var order = new Order
        {
            OrderItems = items,
            DeliveryMethod = deliveryMethod,
            ShippingAddress = orderDTO.shippingAddress,
            Subtotal = items.Sum(x => x.Price * x.Quantity),
            Discount = orderDTO.Discount,
            PaymentSummary = orderDTO.paymentSummry,
            PaymentIntentId = cart.PaymentIntentId,
            BuyerEmail = email
        };

        unit.Repository<Order>().Add(order);

        if (await unit.Complete())
        {
            return order;
        }

        return BadRequest("Problem creating order");
    }
    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<OrderDTO>>> GetOrdersForUser()
    {
        var Order = await unit.Repository<Order>().GetAllWithSpec(new OrderSpecification(User.GetEmail()));
        var OrderToReturn = Order.Select(o => o.ToDto()).ToList();
        return Ok(OrderToReturn);
    }
    [HttpGet("{id:int}")] // api/orders/2
    public async Task<ActionResult<OrderDTO>> GetOrder(int id)
    {
        var order = await unit.Repository<Order>().GetEntityWithSpec(new OrderSpecification(id, User.GetEmail()));
        if (order == null) return NotFound("Order not found");
        return order.ToDto();
    }
}
