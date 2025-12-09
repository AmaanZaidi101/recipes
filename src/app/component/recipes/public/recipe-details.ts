import { Component, inject, signal } from '@angular/core';
import { Recipe, Recipes } from '../../../services/recipes';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-recipe-details',
  imports: [],
  templateUrl: './recipe-details.html',
  styleUrl: './recipe-details.scss',
})
export class RecipeDetails {
  apiService = inject(Recipes);
  router = inject(Router);
  route = inject(ActivatedRoute);
  recipe = signal<Recipe | null>(null);
  recipeId!: number;
  currentPage = signal<number>(1);
  
  ngOnInit(){
    const pageParam = Number(this.route.snapshot.queryParamMap.get('page'));
    if (!isNaN(pageParam)) {
      this.currentPage.set(pageParam);
    }
    this.recipeId = Number(this.route.snapshot.paramMap.get('id'));
    this.getRecipeById(this.recipeId);
    
  }

  getRecipeById(id:number){
    this.apiService.getRecipeById(id).subscribe({
      next:(data)=>{
        this.recipe.set(data);
      }
    })
  }

  goBack() {
  this.router.navigate(['/recipes'], {
    queryParams: { page: this.currentPage() }
  });
 
}
}
