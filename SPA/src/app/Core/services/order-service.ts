import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Ordertype, OrderForCreate } from '../../Shared/Models/order';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  baseUrl = environment.APIUrl;
  private http = inject(HttpClient);

  createOrder(orderForCreate: OrderForCreate) {
    return this.http.post<Ordertype>(this.baseUrl + 'Order', orderForCreate);
  }

  getOrdersForUser() {
    return this.http.get<Ordertype[]>(this.baseUrl + 'Order');
  }

  getOrderDetails(id: number) {
    return this.http.get<Ordertype>(this.baseUrl + 'Order/' + id);
  }
}
