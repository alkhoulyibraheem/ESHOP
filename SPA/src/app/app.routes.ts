import { Routes } from '@angular/router';
import { Shop } from './Faetueres/shop/shop';
import { ProductDetails } from './Faetueres/shop/product-details/product-details';
import { Offers } from './Faetueres/offers/offers';
import { Contact } from './Faetueres/contact/contact';
import { NotFound } from './Shared/component/not-found/not-found';
import { ServerError } from './Shared/component/server-error/server-error';
import { Cart } from './Faetueres/cart/cart';
import { emptyCartGuard } from './Core/guards/empty-cart-guard';
import { Login } from './Faetueres/Account/login/login';
import { Register } from './Faetueres/Account/register/register';
import { Checkout } from './Faetueres/checkout/checkout';
import { authGuard } from './Core/guards/auth-guard';
import { CheckoutSuccess } from './Faetueres/checkout/checkout-success/checkout-success';
import { Order } from './Faetueres/orders/order';
import { OrderDetails } from './Faetueres/orders/order-details/order-details';
import { Admin } from './Faetueres/admin';
import { adminGuardGuard } from './Core/guards/admin-guard-guard';


export const routes: Routes = [
  { path: '', redirectTo: '/catalog', pathMatch: 'full' },
  { path: 'catalog', component: Shop },
  { path: 'catalog/product/:id', component: ProductDetails },
  { path: 'cart', component: Cart, canActivate: [emptyCartGuard] },
  { path: 'Account/Login', component: Login },
  { path: 'Account/Register', component: Register },
  { path: 'offers', component: Offers },
  { path: 'contact', component: Contact },
  { path: 'checkout', component: Checkout, canActivate: [authGuard] },
  { path: 'checkout/success', component: CheckoutSuccess, canActivate: [authGuard] },
  {
    path: 'Order',
    component: Order,
    canActivate: [authGuard],
  },
  {
    path: 'admin',
    component: Admin,
    canActivate: [authGuard],
  },
  {
    path: 'Order/:id',
    component: OrderDetails,
    canActivate: [authGuard],
  },
  { path: 'not-found', component: NotFound },
  { path: 'server-error', component: ServerError },

  { path: '**', redirectTo: '/not-found', pathMatch: 'full' },
];
