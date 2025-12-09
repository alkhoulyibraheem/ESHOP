import { ChangeDetectorRef, Component, inject, OnInit, ViewChild, viewChild } from '@angular/core';
import { ProductServices } from '../../Core/services/product-services';
import { Product } from '../../Shared/Models/Product';
import { MatIcon } from '@angular/material/icon';
import { ProductItemComponent } from './productItem/productItem.component';
import { MatDialog } from '@angular/material/dialog';
import { FiltersDialoge } from './filters-dialoge/filters-dialoge';
import { ProductParms } from '../../Shared/Models/ProductParms';
import { MatMenu, MatMenuTrigger } from '@angular/material/menu';
import { MatListOption, MatSelectionList, MatSelectionListChange } from '@angular/material/list';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { Pagination } from '../../Shared/Models/Pagination';
import { MatFormField, MatSuffix } from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import { MatInput } from '@angular/material/input';
import { MatProgressBar } from '@angular/material/progress-bar';
import { MatProgressSpinner } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-shop',
  imports: [
    ProductItemComponent,
    MatIcon,
    MatMenu,
    MatMenuTrigger,
    MatSelectionList,
    MatListOption,
    MatPaginator,
    MatFormField,
    FormsModule,
    MatInput,
    MatSuffix,
    MatProgressSpinner,
  ],
  templateUrl: './shop.html',
  styleUrl: './shop.scss',
})
export class Shop implements OnInit {
  @ViewChild(MatPaginator) paginator?: MatPaginator;
  private productSer = inject(ProductServices);

  private cd = inject(ChangeDetectorRef);
  private dialogservice = inject(MatDialog);
  products?: Pagination<Product>;
  productParams: ProductParms = new ProductParms();
  SortSelections: string = 'name';
  SortOptions = [
    { Label: 'Alphabetical', value: 'name' },
    { Label: 'Price: Low to High', value: 'priceAsc' },
    { Label: 'Price: High to Low', value: 'priceDesc' },
  ];
  PageSizeOptions = [4, 8, 12, 16];
  ngOnInit(): void {
    this.initializeShop();
  }
  initializeShop() {
    this.productSer.getBrands();
    this.productSer.getTypes();
    this.getProducts();
  }
  getProducts() {
    this.productSer.getProducts(this.productParams).subscribe({
      next: (res) => {
        this.products = res;
        this.cd.detectChanges();
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
  openFilterDialoge() {
    const dialogRef = this.dialogservice.open(FiltersDialoge, {
      width: '500px',
      data: {
        brands: this.productParams.Brands,
        types: this.productParams.Types,
      },
    });
    dialogRef.afterClosed().subscribe({
      next: (res) => {
        if (res) {
          this.productParams.Brands = res.brands;
          this.productParams.Types = res.types;
          this.productParams.pageIndex = 1;
          this.getProducts();
        }
      },
    });
  }
  onSortChange(event: MatSelectionListChange) {
    const selectedOption = event.options[0];
    if (selectedOption) {
      this.productParams.Sort = selectedOption.value;
      this.productParams.pageIndex = 1;
      this.getProducts();
    }
  }
  onPageChanged(event: PageEvent) {
    if (event.pageSize !== this.productParams.pageSize) {
      this.productParams.pageSize = event.pageSize;
      this.paginator?.firstPage();
    } else {
      this.productParams.pageIndex = event.pageIndex + 1;
      this.productParams.pageSize = event.pageSize;
    }

    this.getProducts();
  }
  onSearchChange() {
    this.productParams.pageIndex = 1;
    this.getProducts();
  }
}

