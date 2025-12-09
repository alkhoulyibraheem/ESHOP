import { computed, inject, Injectable, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Cart, CartItems, CartType, coupons } from '../../Shared/Models/catr';
import { Product } from '../../Shared/Models/Product';
import { Router } from '@angular/router';
import { DeliveryMethod } from '../../Shared/Models/DeliveryMothod';

@Injectable({
  providedIn: 'root',
})
export class CartsService {
  BaseUrl = environment.APIUrl;
  private http = inject(HttpClient);
  cart = signal<Cart | null>(null);
  selectedDeliveryMethodId = signal<DeliveryMethod | null>(null);
  private router = inject(Router);
  itemCount = computed(() => this.cart()?.items.reduce((Sum, Item) => Sum + Item.quantity, 0));

  totals = computed(() => {
    const cart = this.cart();
    if (!cart) return;
    const deliveryMethod = this.selectedDeliveryMethodId();
    const subtotal = cart.items.reduce((Sum, Item) => Sum + Item.price * Item.quantity, 0) / 100;
    const deliveryfee = deliveryMethod ? deliveryMethod.price : 0;
    let Discount = 0;
    if (cart.coupon != null) {
      if (cart.coupon.amountOff) {
        Discount = cart.coupon.amountOff;
      } else if(cart.coupon.percentOff) {
        Discount = (subtotal *cart.coupon.percentOff) / 100;
      }else{
        Discount = 0
      }
    }
    return {
      subtotal,
      deliveryfee,
      Discount,
      total: subtotal - Discount + deliveryfee,
    };
  });
  GetCart(id: string) {
    return this.http.get<CartType>(this.BaseUrl + 'Cart?id=' + id).subscribe({
      next: (cart) => this.cart.set(cart),
    });
  }
  SetCart(cart: CartType) {
    return this.http.post<CartType>(this.BaseUrl + 'Cart', cart).subscribe({
      next: (cart) => this.cart.set(cart),
    });
  }
  addItemToCart(item: CartItems | Product, quantity = 1) {
    const cart = this.cart() ?? this.createCart();
    const items = cart.items;
    const index = items.findIndex((i) => i.id === item.id);
    if (index === -1) {
      if (this.isProduct(item)) {
        item = this.mapProductToCartItem(item);
      }
      item.quantity = quantity;
      items.push(item);
    } else {
      items[index].quantity += quantity;
    }
    this.SetCart(cart);
  }

  removeItemFromCart(productId: number, quantity = 1) {
    const cart = this.cart();
    if (!cart) return;
    const index = cart.items.findIndex((i) => i.id === productId);
    if (index !== -1) {
      if (cart.items[index].quantity > quantity) {
        cart.items[index].quantity -= quantity;
      } else {
        cart.items.splice(index, 1);
      }
      if (cart.items.length === 0) {
        this.deleteCart();

        this.router.navigateByUrl('/catalog');
      } else {
        this.SetCart(cart);
      }
    }
  }

  deleteCart() {
    this.http.delete(this.BaseUrl + 'Cart?id=' + this.cart()?.id).subscribe({
      next: () => {
        localStorage.removeItem('cart_id');
        this.cart.set(null);
      },
    });
  }

  createCart(): Cart {
    const cart = new Cart();
    localStorage.setItem('cart_id', cart.id);
    return cart;
  }
  private isProduct(item: CartItems | Product): item is Product {
    return (item as Product).quantityInStock !== undefined;
  }
  private mapProductToCartItem(item: Product): CartItems {
    return {
      id: item.id,
      name: item.name,
      arabicName: item.arabicName,
      price: item.price,
      quantity: 0,
      pictureUrl: item.pictureUrl,
      brand: item.brand,
      type: item.type,
    };
  }
  ApplyCoupon(coupon: string) {
    return this.http.get<coupons>(this.BaseUrl + 'Coupon/' + coupon);
  }
}
