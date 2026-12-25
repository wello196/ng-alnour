
import { HttpClient } from '@angular/common/http';
import { Component, inject, input, LOCALE_ID, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { catchError, of, switchMap } from 'rxjs';

import { FormsModule } from '@angular/forms';
import { Product } from '../models/product';
import { ProductCard } from '../product-card/product-card';
import { SearchPipe } from './pipes/search-pipe';

@Component({
  imports: [ProductCard, SearchPipe, FormsModule],
  selector: 'app-product-list',
  styleUrl: './product-list.css',
  templateUrl: './product-list.html',
})
export class ProductList {
  searchTerm = signal<string>('');

  private http = inject(HttpClient);
  private locale = inject(LOCALE_ID);

  jsonUrl = input.required<string>();

  products = toSignal(
    toObservable(this.jsonUrl).pipe(
      switchMap(url => {
        const localizedUrl =
          this.locale === 'de'
            ? url.replace('.json', '.de.json')
            : url;

        return this.http.get<Product[]>(localizedUrl);
      }),
      catchError(() => of([] as Product[]))
    ),
    { initialValue: [] as Product[] }
  );
}
