import { Component } from '@angular/core';
import { Footer } from '../../shared/footer/footer';
import { Header } from '../../shared/header/header';
import { ProductCategoryLayout } from '../../shared/product-category-layout/product-category-layout';
import { ProductList } from '../../shared/product-list/product-list';


@Component({
  imports: [ ProductCategoryLayout, Header, Footer, ProductList],
  selector: 'app-coupling',
  styleUrl: './coupling.css',
  templateUrl: './coupling.html',
})
export class Coupling {

  
}
