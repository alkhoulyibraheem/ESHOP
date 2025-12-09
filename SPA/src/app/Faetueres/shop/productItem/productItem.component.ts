import { Component, inject, Input, input, OnInit } from '@angular/core';
import { Product } from '../../../Shared/Models/Product';
import { SlicePipe } from '@angular/common';
import { MatCard, MatCardActions, MatCardContent } from '@angular/material/card';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { CartsService } from '../../../Core/services/carts';

@Component({
  selector: 'app-productItem',
  imports: [MatIcon, MatButton, MatCard, MatCardContent, MatCardActions, SlicePipe,RouterLink],
  templateUrl: './productItem.component.html',
  styleUrls: ['./productItem.component.css'],
})
export class ProductItemComponent {
  @Input() product?: Product;
  cartservice = inject(CartsService);
  
}
