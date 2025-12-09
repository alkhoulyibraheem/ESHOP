import { Component, inject } from '@angular/core';
import { ProductServices } from '../../../Core/services/product-services';
import { MatDivider, MatListOption, MatSelectionList } from '@angular/material/list';
import { MAT_DIALOG_DATA, MatDialogActions, MatDialogRef } from '@angular/material/dialog';
import { MatCardActions } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-filters-dialoge',
  imports: [MatDivider, MatSelectionList, MatListOption, FormsModule],
  templateUrl: './filters-dialoge.html',
  styleUrl: './filters-dialoge.scss',
})
export class FiltersDialoge {
  productService = inject(ProductServices);
  
  private dialogRef = inject(MatDialogRef<FiltersDialoge>);
  Data = inject(MAT_DIALOG_DATA);
  BrandSelected: string[] = this.Data.brands;
  TypeSelected: string[] = this.Data.types;
  ApplyFilters() {
    this.dialogRef.close({
      brands: this.BrandSelected,
      types: this.TypeSelected,
    });
  }
}
