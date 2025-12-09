using System;
using core.Entities;
using core.Interface;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers;

public class CouponController(ICouponSer _coupon) : BaseAPIController
{
    [HttpGet("{code}")] // api/coupon/1234
    public async Task<ActionResult<AppCoupon>> ValidateCoupon(string code)
    {
        var coupon = await _coupon.GetCouponFromPromoCode(code);
        if (coupon == null) return NotFound("Coupon not found");
        return coupon;
    }


}
