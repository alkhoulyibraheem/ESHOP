import { Component, inject, OnInit, output } from '@angular/core';
import { Chechout } from '../../../Core/services/chechout';
import { MatRadioButton, MatRadioModule } from '@angular/material/radio';
import { CartsService } from '../../../Core/services/carts';
import { DeliveryMethod } from '../../../Shared/Models/DeliveryMothod';

@Component({
  selector: 'app-checkout-delivery',
  imports: [MatRadioModule],
  templateUrl: './checkout-delivery.html',
  styleUrl: './checkout-delivery.scss',
})
export class CheckoutDelivery implements OnInit {
  CheckoutSer = inject(Chechout);
  cartser = inject(CartsService);
  shpippingComplite = output<boolean>();
  ngOnInit(): void {
    this.CheckoutSer.getDeliveryMethods().subscribe(
      (methods) =>
      {
        if (this.cartser.cart()?.deliveryMethodId)
        {
          const currntDeliveryMethod = methods.find((m) => m.id === this.cartser.cart()?.deliveryMethodId);
          currntDeliveryMethod && this.cartser.selectedDeliveryMethodId.set(currntDeliveryMethod); 
          currntDeliveryMethod && this.shpippingComplite.emit(true);
        }
          
       }

    );
  }
  updateDiliveryMethod(deliveryMethod: DeliveryMethod) {
    this.cartser.selectedDeliveryMethodId.set(deliveryMethod);
    const cart = this.cartser.cart();
    if (cart) {
      cart.deliveryMethodId = deliveryMethod.id;
      this.cartser.SetCart(cart);
      this.shpippingComplite.emit(true);
    }
  }
}
