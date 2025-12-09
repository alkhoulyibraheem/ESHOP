import { Component, inject, OnInit} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./Layout/header/header";
import { Shop } from "./Faetueres/shop/shop";
import { CartsService } from './Core/services/carts';
import { Account } from './Core/services/account';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  title = 'ESHOP';
  cartservice = inject(CartsService);
  accountservice = inject(Account);
  ngOnInit(): void {
    const cartId = localStorage.getItem('cart_id');
    if (cartId) this.cartservice.GetCart(cartId);
    this.accountservice.getUserInfo();
  }
}