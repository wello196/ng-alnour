import { HttpClient } from '@angular/common/http';
import { Component, inject, input } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { catchError, of, switchMap } from 'rxjs';

import { Product } from '../models/product';
import { ProductCard } from '../product-card/product-card';


@Component({
  imports: [ProductCard],
  selector: 'app-product-list',
  styleUrl: './product-list.css',
  templateUrl: './product-list.html',
})
export class ProductList {
  private http = inject(HttpClient);

  jsonUrl = input.required<string>();

  products = toSignal(
    toObservable(this.jsonUrl).pipe(
      switchMap(url => this.http.get<Product[]>(url)),
      catchError(() => of([] as Product[]))
    ),
    { initialValue: [] as Product[] }
  );
}