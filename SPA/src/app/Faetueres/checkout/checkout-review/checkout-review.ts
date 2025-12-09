import { Component, inject, Input, input } from '@angular/core';
import { CartsService } from '../../../Core/services/carts';
import { ConfirmationToken } from '@stripe/stripe-js';
import { AddressPipe } from '../../../Shared/pipes/address-pipe';
import { PaymentCardPipe } from '../../../Shared/pipes/payment-card-pipe';

@Component({
  selector: 'app-checkout-review',
  imports: [AddressPipe, PaymentCardPipe],
  templateUrl: './checkout-review.html',
  styleUrl: './checkout-review.scss',
})
export class CheckoutReview {
  cartService = inject(CartsService);
  @Input() confirmationToken?: ConfirmationToken;
}
