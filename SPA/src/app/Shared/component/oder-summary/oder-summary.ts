import { Component, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatFormField } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { Router, RouterLink } from '@angular/router';
import { CartsService } from '../../../Core/services/carts';
import { Location } from '@angular/common';
import { StripeService } from '../../../Core/services/stripe-service';
import { FormsModule } from '@angular/forms';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-oder-summary',
  imports: [MatButton, MatFormField, MatInput, RouterLink, FormsModule, MatIcon],
  templateUrl: './oder-summary.html',
  styleUrl: './oder-summary.scss',
})
export class OderSummary {
  cartService = inject(CartsService);
  stripeService = inject(StripeService);
  location = inject(Location);
  code?: string;
  

  applyCouponCode() {
    if (!this.code) return;
    this.cartService.ApplyCoupon(this.code).subscribe({
      next: (coupons) => {
        const cart = this.cartService.cart();
        if (cart) {
          cart.coupon = coupons;
          this.cartService.SetCart(cart);
          this.code = undefined;
          if (this.location.path() === '/checkout') {
            setTimeout(() => {
              this.stripeService.createOrUpdatePaymentIntent().subscribe();
            }, 100);
          }
        }
      },
    });
  }

  async removeCouponCode() {
    const cart = this.cartService.cart();
    if (!cart) return;
    if (cart.coupon) cart.coupon = undefined;
    this.cartService.SetCart(cart);
    if (this.location.path() === '/checkout') {
      setTimeout(() => {
        this.stripeService.createOrUpdatePaymentIntent().subscribe();
      }, 100);
    }
  }
}
