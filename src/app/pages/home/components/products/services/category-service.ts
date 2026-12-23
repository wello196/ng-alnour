import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Category } from '../model/category';

@Service()
export class CategoryService {
    categories='categories.json';
    private httClient=inject(HttpClient)
    getCategories(){
        return this.httClient.get<Category[]>(this.categories);
    }
}
