import { Component, inject, OnInit } from '@angular/core';
import { OrderService } from '../../../Core/services/order-service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Ordertype } from '../../../Shared/Models/order';
import { MatCard } from '@angular/material/card';
import { CommonModule, DatePipe } from '@angular/common';
import { AddressPipe } from "../../../Shared/pipes/address-pipe";
import { PaymentCardPipe } from "../../../Shared/pipes/payment-card-pipe";
import { MatButton } from '@angular/material/button';
import { Snackbar } from '../../../Core/services/snackbar';

@Component({
  selector: 'app-order-details',
  imports: [MatCard, DatePipe, CommonModule, AddressPipe, PaymentCardPipe, RouterLink, MatButton],
  templateUrl: './order-details.html',
  styleUrl: './order-details.scss',
})
export class OrderDetails implements OnInit {
  private OrderSer = inject(OrderService);
  private ActivedRoute = inject(ActivatedRoute);
  private router = inject(Router);
  private SnakSer = inject(Snackbar);
  Order?: Ordertype;
  LodeOrder() {
    const id = this.ActivedRoute.snapshot.paramMap.get('id');
    if (!id || isNaN(+id)) {
      this.router.navigateByUrl('/Order');
      return;
    }
    this.OrderSer.getOrderDetails(+id).subscribe({
      next: (order) => (this.Order = order),
      error: (error) => {
        this.SnakSer.error(error.message)
        this.router.navigateByUrl('/Order');
      },
    });
  }
  ngOnInit(): void {
    this.LodeOrder();
  }
}
