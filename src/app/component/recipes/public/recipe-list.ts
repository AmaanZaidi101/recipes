import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Recipe, Recipes } from '../../../services/recipes';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-recipe-list',
  imports: [CommonModule],
  templateUrl: './recipe-list.html',
  styleUrl: './recipe-list.scss',
})
export class RecipeList {
  private recipeService = inject(Recipes);
  route = inject(ActivatedRoute);
  private router = inject(Router);
  recipes = signal<Recipe[]>([]);
  currentPage:number = 1;
  pageSize: number = 12;
  total: number = 0;

  constructor() {
  }

  ngOnInit() {
    const pageParam = Number(this.route.snapshot.queryParamMap.get('page'));
    if (!isNaN(pageParam)) {
      this.currentPage = Math.max(pageParam,this.currentPage);
    }
    this.loadRecipes(this.currentPage, this.pageSize);
  }

  loadRecipes(page: number, pageSize: number) {
    this.recipeService.getAllRecipes(page, pageSize).subscribe({
      next: (data) => {
        this.total = data.total;
        this.recipes.set(data.recipes); // adjust depending on API structure
      },
    });
  }

  redirectToDetails(id: number){
    this.router.navigate(['recipes', id],{
      queryParams: { page: this.currentPage }
    });
  }

  next(){
    if(this.currentPage * this.pageSize < this.total){
      this.currentPage++;
      this.loadRecipes(this.currentPage, this.pageSize);
    }
  }

  prev(){
    if(this.currentPage !== 1){
      this.currentPage--;
      this.loadRecipes(this.currentPage, this.pageSize);
    }
  }
}
