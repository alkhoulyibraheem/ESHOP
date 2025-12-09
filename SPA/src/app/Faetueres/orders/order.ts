import { Component, inject, OnInit } from '@angular/core';
import { OrderService } from '../../Core/services/order-service';
import { OrderForCreate, Ordertype } from '../../Shared/Models/order';
import { RouterLink } from '@angular/router';
import { CurrencyPipe, DatePipe } from '@angular/common';

@Component({
  selector: 'app-order',
  imports: [RouterLink,DatePipe,CurrencyPipe],
  templateUrl: './order.html',
  styleUrl: './order.scss',
})
export class Order implements OnInit {

  private OrderSer = inject(OrderService);
  Orders: Ordertype[] = [];
  ngOnInit(): void {
    this.OrderSer.getOrdersForUser().subscribe({
      next: (orders) => {
        this.Orders = orders;
      },
    });
  }
}
