import { HttpClient } from '@angular/common/http';
import { Service } from '@angular/core';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class AppService {

    constructor(private http:HttpClient){}
    
 getAllProducts(){
    return this.http.get('https://dummyjson.com/recipes');
  }

   getSingleProducts(id: any){
    return this.http.get(`https://dummyjson.com/recipes/${id}`);
  }

}
