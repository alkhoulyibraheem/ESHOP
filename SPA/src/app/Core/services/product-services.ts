import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Pagination } from '../../Shared/Models/Pagination';
import { Product } from '../../Shared/Models/Product';
import { ProductParms } from '../../Shared/Models/ProductParms';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ProductServices {
  baseUrl = environment.APIUrl;
  private http = inject(HttpClient);
  Brands: string[] = [];
  Types: string[] = [];
  getProducts(ProductParms: ProductParms) {
    let params = new HttpParams();
    if (ProductParms.Brands.length > 0) {
      params = params.append('Brands', ProductParms.Brands.join(','));
    }
    if (ProductParms.Types.length > 0) {
      params = params.append('Types', ProductParms.Types.join(','));
    }
    if (ProductParms.Sort) {
      params = params.append('Sort', ProductParms.Sort);
    }
    if (ProductParms.Search) {
      params = params.append('Search', ProductParms.Search);
    }
    params = params.append('pageIndex', ProductParms.pageIndex.toString());
    params = params.append('pageSize', ProductParms.pageSize.toString());
    return this.http.get<Pagination<Product>>(this.baseUrl + 'Product', {
      params,
      withCredentials: true,
    });
  }
  getProduct(id: number) {
    return this.http.get<Product>(this.baseUrl + 'Product/' + id);
  }
  getBrands() {
    if (this.Brands.length > 0) {
      return;
    }
    return this.http.get<string[]>(this.baseUrl + 'Product/Brand').subscribe({
      next: (res) => {
        this.Brands = res;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
  getTypes() {
    if (this.Types.length > 0) {
      return;
    }
    return this.http.get<string[]>(this.baseUrl + 'Product/Type').subscribe({
      next: (res) => {
        this.Types = res;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
