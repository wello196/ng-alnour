import { Component, input } from '@angular/core';

@Component({
  selector: 'app-product-category-layout',
  standalone: true,
  templateUrl: './product-category-layout.html',
  styleUrl: './product-category-layout.css',
})
export class ProductCategoryLayout {
  title = input.required<string>(); 
  description = input.required<string>();
}