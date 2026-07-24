import { ChangeDetectorRef, Component } from '@angular/core';
import { Card } from '../card/card';
import { AppService } from '../app-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-recipe',
  imports: [CommonModule,Card],
  templateUrl: './recipe.html',
  styleUrl: './recipe.css',
})
export class Recipe {
   data: any[] = [];
   constructor(private api: AppService,private cdr:ChangeDetectorRef) {}

   ngOnInit(){
     this.api.getAllProducts().subscribe((res: any)=> {
       this.data = res.recipes;
       console.log(this.data);
       this.cdr.detectChanges();

     })
}
}
