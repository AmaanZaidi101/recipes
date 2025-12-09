import { Routes } from '@angular/router';
import { RecipeList } from './component/recipes/public/recipe-list';
import { RecipeDetails } from './component/recipes/public/recipe-details';


export const routes: Routes = [
    {
        path: '',
        redirectTo: 'recipes',
        pathMatch:'full'
    },
    {
        path: 'recipes',
        component: RecipeList,
        pathMatch:'full'
    },
    {
        path:'recipes/:id',
        component:RecipeDetails
    },
    {
        path:'recipes/edit/:id',
        loadComponent: ()=>import('./component/recipes/admin/edit-recipe')
        .then(m=>m.EditRecipe),
    },
    { path: '**', redirectTo: '' }
];
