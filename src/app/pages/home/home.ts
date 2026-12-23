import { Component } from '@angular/core';
import { Footer } from '../../shared/footer/footer';
import { Header } from '../../shared/header/header';
import { About } from './components/about/about';
import { Certs } from './components/certs/certs';
import { Contact } from './components/contact/contact';
import { Hero } from './components/hero/hero';
import { Products } from './components/products/products';
import { TrustedPartners } from './components/trusted-partners/trusted-partners';


@Component({
  imports: [Header, Hero, About, Products, TrustedPartners, Certs, Contact, Footer],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
