using System;
using core.Entities;

namespace core.Interface;

public interface ICouponSer
{
    Task<AppCoupon?> GetCouponFromPromoCode(string code);

}
