import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Recipe } from './recipe/recipe';
import { Detail } from './detail/detail';

export const routes: Routes = [
     {path:'',component:Home},
    {path:'about',component:About},
    {path:'contact',component:Contact},
    {path:'product',component:Recipe},
    {path:'detail/:id',component:Detail}
];
