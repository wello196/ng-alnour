import { Component } from '@angular/core';
import { Footer } from '../../shared/footer/footer';
import { Header } from '../../shared/header/header';
import { ProductCategoryLayout } from '../../shared/product-category-layout/product-category-layout';
import { ProductList } from '../../shared/product-list/product-list';

@Component({
  imports: [Header, ProductCategoryLayout, Footer, ProductList],
  selector: 'app-sprocket-chain',
  styleUrl: './sprocket-chain.css',
  templateUrl: './sprocket-chain.html',
})
export class SprocketChain {}
