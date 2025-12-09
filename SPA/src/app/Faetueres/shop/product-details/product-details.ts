import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ProductServices } from '../../../Core/services/product-services';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Product } from '../../../Shared/Models/Product';
import { FocusNext } from '@angular/cdk/menu';
import { MatIcon } from '@angular/material/icon';
import { MatButton, MatFabButton } from '@angular/material/button';
import { MatDivider } from '@angular/material/divider';
import { MatFormField } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { CartsService } from '../../../Core/services/carts';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-details',
  imports: [RouterLink, MatIcon, MatButton, MatDivider, MatFormField, MatInput, FormsModule],
  templateUrl: './product-details.html',
  styleUrl: './product-details.scss',
})
export class ProductDetails implements OnInit {
  private cd = inject(ChangeDetectorRef);
  private productServices = inject(ProductServices);
  private activatedRoute = inject(ActivatedRoute);
  cartService = inject(CartsService);
  product?: Product;
  quantityInCart = 0;
  quantity = 1;

  ngOnInit(): void {
    const id = this.activatedRoute.snapshot.paramMap.get('id');

    if (id) {
      this.productServices.getProduct(+id).subscribe({
        next: (res) => {
          this.product = res;
          this.updateQuantityInCart();
          this.cd.detectChanges();
        },
        error: (err) => {
          console.log(err);
        },
      });
    }
  }
  updateQuantityInCart() {
    this.quantityInCart =
      this.cartService.cart()?.items.find((i) => i.id === this.product?.id)?.quantity || 0;
    this.quantity = this.quantityInCart || 1;
  }

  getButtonText() {
    return this.quantityInCart > 0 ? 'Update cart' : 'Add to cart';
  }

  updateCart() {
    if (!this.product) return;
    if (this.quantity > this.quantityInCart) {
      const itemsToAdd = this.quantity - this.quantityInCart;
      this.quantityInCart += itemsToAdd;
      this.cartService.addItemToCart(this.product, itemsToAdd);
    } else {
      const itemsToRemove = this.quantityInCart - this.quantity;
      this.quantityInCart -= itemsToRemove;
      this.cartService.removeItemFromCart(this.product.id, itemsToRemove);
    }
  }
}
