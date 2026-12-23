import { Component } from '@angular/core';
import { Footer } from '../../shared/footer/footer';
import { Header } from '../../shared/header/header';
import { ProductCategoryLayout } from '../../shared/product-category-layout/product-category-layout';
import { ProductList } from '../../shared/product-list/product-list';

@Component({
  imports: [Footer, ProductList, ProductCategoryLayout, Header],
  selector: 'app-pulleys',
  styleUrl: './pulleys.css',
  templateUrl: './pulleys.html',
})
export class Pulleys {}
