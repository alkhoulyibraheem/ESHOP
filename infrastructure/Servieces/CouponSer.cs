using System;
using core.Entities;
using core.Interface;
using Microsoft.Extensions.Configuration;
using Stripe;

namespace infrastructure.Servieces;

public class CouponSer : ICouponSer
{
    public CouponSer(IConfiguration config)
    {
        StripeConfiguration.ApiKey = config["StripeSettings:SecretKey"];
    }

    public async Task<AppCoupon?> GetCouponFromPromoCode(string code)
    {
        try
        {
            if (string.IsNullOrWhiteSpace(code))
                return null;

            var promotionService = new PromotionCodeService();
            var options = new PromotionCodeListOptions { Code = code };

            var promotionCodes = await promotionService.ListAsync(options);
            var promotionCode = promotionCodes.FirstOrDefault();

            if (promotionCode == null)
                return null;

            if (promotionCode.Promotion == null || string.IsNullOrWhiteSpace(promotionCode.Promotion.CouponId))
                return null;

            var couponService = new CouponService();
            var couponId = promotionCode.Promotion.CouponId;

            var coupon = await couponService.GetAsync(couponId);

            if (coupon == null)
                return null;

            return new AppCoupon
            {
                Id = coupon.Id,
                Name = coupon.Name,
                AmountOff = coupon.AmountOff,
                PercentOff = coupon.PercentOff,
                PromotionCode = promotionCode.Code
            };
        }
        catch
        {
            return null;
        }
    }
}
