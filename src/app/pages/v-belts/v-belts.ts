import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Footer } from '../../shared/footer/footer';
import { Header } from '../../shared/header/header';
import { ProductCategoryLayout } from '../../shared/product-category-layout/product-category-layout';
import { ProductList } from '../../shared/product-list/product-list';

@Component({
  imports: [Footer, ProductList, Header, ProductCategoryLayout,RouterLink],
  selector: 'app-v-belts',
  styleUrl: './v-belts.css',
  templateUrl: './v-belts.html',
})
export class VBelts {}
