import { Pipe, PipeTransform } from '@angular/core';
import { Product } from '../../models/product';

@Pipe({
  name: 'search',
})
export class SearchPipe implements PipeTransform {
  transform(value:Product[] , search:string){
    if(!value){
      return [];
    }
     const term = search?.trim().toLowerCase();
     if (!term) {
      return value;
    }
    return value.filter(v=>v.name.toLowerCase().includes(term))
  }
}
