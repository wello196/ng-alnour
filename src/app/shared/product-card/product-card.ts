import { Component, input } from '@angular/core';

@Component({
  selector: 'app-product-card',
  standalone: true,
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  name = input.required<string>();
  image = input.required<string>();
  imageAlt = input.required<string>();
  description = input.required<string>();
}