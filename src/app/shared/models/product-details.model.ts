import { Product } from './product';

export interface ProductDetails extends Product {
  longDescription: string[];
  features?: string[];
  technicalTables?: ProductTechnicalTable[];
}

export interface ProductTechnicalTable {
  title: string;
  columns: string[];
  rows: string[][];
}