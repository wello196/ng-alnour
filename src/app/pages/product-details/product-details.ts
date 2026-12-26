
import { DOCUMENT } from '@angular/common';
import {
  Component,
  DestroyRef,
  inject,
  input,
  OnInit,
  signal
} from '@angular/core';
import { RouterLink } from '@angular/router';

import { Header } from '../../shared/header/header';
import { ProductDetails as ProductDetailsModel } from '../../shared/models/product-details.model';
import { ProductDetailsService } from './services/product-details-service';

@Component({
  imports: [RouterLink, Header],
  selector: 'app-product-details',
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails implements OnInit {
  slug = input.required<string>();
  category = input.required<string>();

  private productDetailsService = inject(ProductDetailsService);
  private destroyRef = inject(DestroyRef);
  private document = inject(DOCUMENT);

  product = signal<ProductDetailsModel | undefined>(undefined);

  ngOnInit() {
    this.getProduct();
  }

  getProduct() {
    const subscription = this.productDetailsService
      .getProduct(this.category(), this.slug())
      .subscribe((value: ProductDetailsModel | undefined) => {
        this.product.set(value);
        console.log(value);
      });

    this.destroyRef.onDestroy(() => subscription.unsubscribe());
  }

  getWhatsAppUrl(): string {
    const product = this.product();

    if (!product) return '';

    const message = `Hello Al Nour, I'm interested in ${product.name}.
Could you please provide more details and a quotation?

Product page: ${this.document.location?.href ?? ''}`;

    return `https://wa.me/201005147221?text=${encodeURIComponent(message)}`;
  }
}
