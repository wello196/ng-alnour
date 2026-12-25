import { HttpClient } from '@angular/common/http';
import { inject, Injectable, LOCALE_ID } from '@angular/core';
import { Category } from '../model/category';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  private readonly http = inject(HttpClient);
  private readonly locale = inject(LOCALE_ID);

  private readonly categories =
    this.locale === 'de' ? 'categories.de.json' : 'categories.json';

  getCategories() {
    return this.http.get<Category[]>(this.categories);
  }
}

