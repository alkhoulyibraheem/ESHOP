using System;
using core.Entities;

namespace core.Interface;

public interface IPaymentServiec
{
    Task<ShoppingCart?> CreateOrUpdatePaymentIntent(string CartId);
    Task<string> ReFundPaymentIntent(string paymentIntentId);

}
