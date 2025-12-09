import { ChangeDetectorRef, Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { OderSummary } from '../../Shared/component/oder-summary/oder-summary';
import { MatStep, MatStepper, MatStepperModule } from '@angular/material/stepper';
import { MatButton } from '@angular/material/button';
import { Router, RouterLink } from '@angular/router';
import { StripeService } from '../../Core/services/stripe-service';
import { ConfirmationToken, StripeAddressElement, StripeAddressElementChangeEvent, StripePaymentElement, StripePaymentElementChangeEvent} from '@stripe/stripe-js';
import { Snackbar } from '../../Core/services/snackbar';
import { MatCheckboxChange, MatCheckboxModule } from '@angular/material/checkbox';
import { StepperSelectionEvent } from '@angular/cdk/stepper';
import { address } from '../../Shared/Models/User';
import { Account } from '../../Core/services/account';
import { CheckoutDelivery } from "./checkout-delivery/checkout-delivery";
import { CartsService } from '../../Core/services/carts';
import { CheckoutReview } from "./checkout-review/checkout-review";
import { OrderForCreate, ShippingAddress } from '../../Shared/Models/order';
import { OrderService } from '../../Core/services/order-service';


@Component({
  selector: 'app-checkout',
  imports: [
    OderSummary,
    MatStepperModule,
    MatStep,
    MatButton,
    RouterLink,
    MatCheckboxModule,
    CheckoutDelivery,
    CheckoutReview,
  ],
  templateUrl: './checkout.html',
  styleUrl: './checkout.scss',
})
export class Checkout implements OnInit, OnDestroy {
  private Stripeser = inject(StripeService);
  private AddressElenmt?: StripeAddressElement;
  private PaymentElement?: StripePaymentElement;
  private SnckSer = inject(Snackbar);
  private AccountSer = inject(Account);
  CartSer = inject(CartsService);
  private OrderSer = inject(OrderService);
  comformationToken?: ConfirmationToken;
  private cd = inject(ChangeDetectorRef);
  private router = inject(Router);
  isDefaultAddress = false;
  completionStauts = signal({ Address: false, shipping: false, payment: false });

  async ngOnInit() {
    try {
      this.AddressElenmt = await this.Stripeser.createAddressElement();
      this.AddressElenmt.mount('#address-element');
      this.AddressElenmt.on('change', this.handelAddressChange);
      this.PaymentElement = await this.Stripeser.createPaymentElement();
      this.PaymentElement.mount('#payment-element');
      this.PaymentElement.on('change', this.handelPaymentChange);
    } catch (error: any) {
      this.SnckSer.error(error.message);
    }
  }
  ngOnDestroy(): void {
    this.Stripeser.disposeElements();
  }

  async getcomformationToken() {
    try {
      if (Object.values(this.completionStauts()).every(Boolean)) {
        const { confirmationToken, error } = await this.Stripeser.createconfirmationToken();
        if (error) {
          throw new Error(error.message);
        }
        this.comformationToken = { ...confirmationToken };
        this.cd.detectChanges();
        console.log(this.comformationToken);
      }
    } catch (error: any) {
      this.SnckSer.error(error.message);
    }
  }

  toggleDefaultAddress(event: MatCheckboxChange) {
    this.isDefaultAddress = event.checked;
  }

  async OnStepeChange($event: StepperSelectionEvent) {
    if ($event.selectedIndex === 1) {
      if (this.isDefaultAddress) {
        const address = (await this.GetAddressFromStripeAddressElement()) as address;
        address && this.AccountSer.updateAddress(address).subscribe();
      }
    }
    if ($event.selectedIndex === 2) {
      this.Stripeser.createOrUpdatePaymentIntent().subscribe();
    }
    if ($event.selectedIndex === 3) {
      await this.getcomformationToken();
    }
  }
  private async GetAddressFromStripeAddressElement(): Promise<address | ShippingAddress | null> {
    const result = await this.AddressElenmt?.getValue();
    const address = result?.value.address;
    return address
      ? {
          ...address,
          name: result.value.name,
          line2: address.line2 || undefined,
        }
      : null;
  }

  handelAddressChange = (event: StripeAddressElementChangeEvent) => {
    this.completionStauts.update((state) => ({
      ...state,
      Address: event.complete,
    }));
  };
  handelPaymentChange = (event: StripePaymentElementChangeEvent) => {
    this.completionStauts.update((state) => ({
      ...state,
      payment: event.complete,
    }));
  };
  handelshippingChange = (event: boolean) => {
    this.completionStauts.update((state) => ({
      ...state,
      shipping: event,
    }));
  };
  async checkout(stepper: MatStepper) {
    try {
      const result = await this.Stripeser.confirmPayment(this.comformationToken!);
      setTimeout(async () => {
        if (result.paymentIntent?.status === 'succeeded') {
          const OrderForCreate = await this.createOrderModel();
          this.OrderSer.createOrder(OrderForCreate).subscribe({
            next: (order) => {
              this.CartSer.deleteCart();
              this.CartSer.selectedDeliveryMethodId.set(null);
              this.router.navigateByUrl('/checkout/success');
            },
            error(err) {
              throw new Error(err.message);
            },
          });
        }
      }, 100);
      if (result.error) {
        throw new Error(result.error.message);
      }
    } catch (error: any) {
      this.SnckSer.error(error.message);
      stepper.previous();
    }
  }

  private async createOrderModel(): Promise<OrderForCreate> {
    const cart = this.CartSer.cart();
    const shippingAddress = (await this.GetAddressFromStripeAddressElement()) as ShippingAddress;
    const card = this.comformationToken?.payment_method_preview.card;

    if (!cart?.id || !cart.deliveryMethodId || !card || !shippingAddress) {
      throw new Error('Problem creating order');
    }

    const orderForCreate: OrderForCreate = {
      cartId: cart.id,
      PaymentSummry: {
        last4: +card.last4,
        brand: card.brand,
        expMonth: card.exp_month,
        expYear: card.exp_year,
      },
      deliveryMethodId: cart.deliveryMethodId,
      shippingAddress,
      discount: this.CartSer.totals()?.Discount,
    };
    return orderForCreate;
  }
}
