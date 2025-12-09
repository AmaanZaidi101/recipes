import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface RecipesResponse {
  recipes: Recipe[];
  total: number;
  skip: number;
  limit: number;
}

export interface Recipe {
  id: number;
  name: string;
  image: string;
  cookTimeMinutes: number;
  prepTimeMinutes: number;
  servings: number;
  rating: number;
  mealType: string[];
  difficulty: string;
  cuisine: string;
  tags: string[];
  caloriesPerServing: number;
  reviewCount: number;
  ingredients: string[];
  instructions: string[];
}

@Injectable({
  providedIn: 'root'
})
export class Recipes {
  apiUrl = 'https://dummyjson.com/recipes';

  constructor(private httpClient:HttpClient){
  }

  getAllRecipes(page: number, pageSize: number):Observable<RecipesResponse>{
    const skip = (page - 1) * pageSize;
    return this.httpClient.get<RecipesResponse>(
    `${this.apiUrl}?limit=${pageSize}&skip=${skip}`
    );
  }

  getRecipeById(id: number):Observable<Recipe>{
    return this.httpClient.get<Recipe>(`${this.apiUrl}/${id}`);
  }
}
