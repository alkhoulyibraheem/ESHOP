import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { DeliveryMethod } from '../../Shared/Models/DeliveryMothod';
import { of, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Chechout {
  BaseUrl = environment.APIUrl;
  http = inject(HttpClient);
  DelvieryMethods: DeliveryMethod[] = [];
  
  getDeliveryMethods() {
    if (this.DelvieryMethods.length > 0)
    {
      return of(this.DelvieryMethods);
    }
    return this.http
      .get<DeliveryMethod[]>(this.BaseUrl + 'Payment/delivery-Methods')
      .pipe(
        tap((methods) => {
          this.DelvieryMethods = methods.sort((a, b) => a.price - b.price);
          return methods;
        }));
    
  }
  
}
