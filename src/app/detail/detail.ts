import { ChangeDetectorRef, Component } from '@angular/core';
import { AppService } from '../app-service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-detail',
  imports: [CommonModule],
  templateUrl: './detail.html',
  styleUrl: './detail.css',
})
export class Detail {
   product: any;
  id: any;

  constructor(private api:AppService,private cdr:ChangeDetectorRef,private ar:ActivatedRoute) {}

  ngOnInit(){
    this.id=this.ar.snapshot.params['id'];
    this.api.getSingleProducts(this.id).subscribe((res: any) => {
      this.product = res;
      this.cdr.detectChanges();
    })
  }
}
