import { Component, inject, input } from '@angular/core';
import { CartsService } from '../../../Core/services/carts';
import { RouterLink } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { CartItems, CartType } from '../../../Shared/Models/catr';

@Component({
  selector: 'app-cart-item',
  imports: [RouterLink, MatButton, MatIcon],
  templateUrl: './cart-item.html',
  styleUrl: './cart-item.scss',
})
export class CartItem {
  item = input.required<CartItems>();
  cartService = inject(CartsService);

  incrematQuantity() {
    this.cartService.addItemToCart(this.item());
  }

  decrematQuantity() {
    this.cartService.removeItemFromCart(this.item().id);
  }
  removeItem() {
    this.cartService.removeItemFromCart(this.item().id, this.item().quantity);
  }
}
