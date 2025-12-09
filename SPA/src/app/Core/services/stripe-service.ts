import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { ConfirmationToken, loadStripe, Stripe, StripeAddressElement, StripeAddressElementOptions, StripeElements, StripePaymentElement } from '@stripe/stripe-js';
import { CartsService } from './carts';
import { S, T } from '@angular/cdk/keycodes';
import { CartType } from '../../Shared/Models/catr';
import { first, firstValueFrom, map } from 'rxjs';
import { Account } from './account';

@Injectable({
  providedIn: 'root',
})
export class StripeService {
  baseUrl = environment.APIUrl;
  http = inject(HttpClient);
  private cartService = inject(CartsService);
  private elements?: StripeElements;
  private addressElement?: StripeAddressElement;
  private paymentElement?: StripePaymentElement;
  private accountService = inject(Account);
  private stripePromise: Promise<Stripe | null>;

  constructor() {
    this.stripePromise = loadStripe(environment.StripePublicKey);
  }

  getStripeInstance() {
    return this.stripePromise;
  }

  async initializeElements() {
    if (!this.elements) {
      const stripe = await this.getStripeInstance();
      if (stripe) {
        const cart = await firstValueFrom(this.createOrUpdatePaymentIntent());
        this.elements = stripe.elements({
          clientSecret: cart.clientSecret,
          appearance: {
            labels: 'floating',
          },
          locale: 'en',
        });
      } else {
        throw new Error('Stripe is not initialized');
      }
    }
    return this.elements;
  }

  async createAddressElement() {
    if (!this.addressElement) {
      const elements = await this.initializeElements();
      if (elements) {
        const user = this.accountService.currentUser();
        let defaultValues: StripeAddressElementOptions['defaultValues'] = {};
        if (user) defaultValues.name = user.firstName + ' ' + user.lasttName;
        if (user?.address) defaultValues.address = user.address;
        if (user?.address && defaultValues.address) defaultValues.address.postal_code = '12345';

        const options: StripeAddressElementOptions = {
          mode: 'shipping',
          allowedCountries: ['EG', 'SA', 'AE'],
          defaultValues,
        };
        this.addressElement = elements.create('address', options);
      } else {
        throw new Error('Stripe Elements has not been loaded');
      }
    }
    return this.addressElement;
  }


  async createPaymentElement() {
    if (!this.paymentElement) {
      const elements = await this.initializeElements();
      if (elements) {
        this.paymentElement = elements.create('payment');
      } else {
        throw new Error('Stripe Elements has not been loaded');
      }
    }
    return this.paymentElement;
  }


  createOrUpdatePaymentIntent() {
    const cartId = localStorage.getItem('cart_id');
    if (!cartId) throw new Error('Cart is null');
    return this.http.post<CartType>(this.baseUrl + 'Payment/' + cartId, {}).pipe(
      map((cart) => {
        this.cartService.cart.set(cart);
        this.cartService.SetCart(cart);  
        return cart;
      })
    );
  }
  async createconfirmationToken() {
    const stripe = await this.getStripeInstance();
    const elements = await this.initializeElements();
    const result = await elements.submit();
    if (result.error) { 
      throw new Error(result.error.message);
    }
    if (stripe) {
      return await stripe.createConfirmationToken({ elements });
    }else{
      throw new Error('Stripe is not initialized');
    }

  }

  async confirmPayment( comformationToken : ConfirmationToken) {
    const stripe = await this.getStripeInstance();
    const elements = await this.initializeElements();
    const result = await elements.submit();
    if (result.error) {
      throw new Error(result.error.message);
    }
    const clientSecret = this.cartService.cart()?.clientSecret;
    if(clientSecret&&stripe){
      return await stripe.confirmPayment({
        clientSecret,
        confirmParams: {
          confirmation_token : comformationToken.id
          
        },
        redirect: 'if_required',
      });
    }
    else {
      throw new Error('Stripe is not initialized');
    }
  }

  disposeElements() {
    this.elements = undefined;
    this.addressElement = undefined;
    this.paymentElement = undefined;
  }
}
