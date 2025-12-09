import { Component, inject } from '@angular/core';
import { CartsService } from '../../Core/services/carts';
import { CartItem } from "./cart-item/cart-item";
import { OderSummary } from "../../Shared/component/oder-summary/oder-summary";

@Component({
  selector: 'app-cart',
  imports: [CartItem, OderSummary],
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
})
export class Cart {
  cartService = inject(CartsService);
}
