import { HttpClient } from '@angular/common/http';
import { inject, Injectable, LOCALE_ID } from '@angular/core';
import { map } from 'rxjs';

import { ProductDetails } from '../../../shared/models/product-details.model';

@Injectable({
  providedIn: 'root'
})
export class ProductDetailsService {
  private http = inject(HttpClient);
  private locale = inject(LOCALE_ID);

  getProduct(category: string, slug: string) {
    return this.http
      .get<ProductDetails[]>(
        `product-details/${this.locale}/${category}.json`
      )
      .pipe(
        map(products => products.find(product => product.slug === slug))
      );
  }
}