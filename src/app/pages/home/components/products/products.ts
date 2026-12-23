import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Category } from './model/category';
import { CategoryService } from './services/category-service';


@Component({
  imports: [RouterLink],
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products implements OnInit {
   private categoryService=inject(CategoryService);
   categories=signal<Category[]>([]);
   private destroyRef = inject(DestroyRef);
  ngOnInit() {
    return this.getCategories()
  }

  getCategories(){
    const subscription= this.categoryService.getCategories().subscribe((data:Category[])=>this.categories.set(data));
     this.destroyRef.onDestroy(()=>{
      subscription.unsubscribe();
    });
  }
 

  


}
