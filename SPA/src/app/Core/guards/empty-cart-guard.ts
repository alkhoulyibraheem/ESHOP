import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { CartsService } from '../services/carts';
import { Snackbar } from '../services/snackbar';

export const emptyCartGuard: CanActivateFn = (route, state) => {
  const cartser = inject(CartsService);
  const router = inject(Router);
  const snack = inject(Snackbar);
  if (!localStorage.getItem("cart_id")) {
    snack.error("Cart is Empty");
    return false;
  }
  return true;
};
