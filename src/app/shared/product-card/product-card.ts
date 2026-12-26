import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-card',
  standalone: true,
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
  imports: [RouterLink],
})
export class ProductCard {
  name = input.required<string>();
  image = input.required<string>();
  imageAlt = input.required<string>();
  description = input.required<string>();
  slug = input.required<string>();
}