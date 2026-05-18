import { ChangeDetectorRef, Component } from '@angular/core';
import { ApiService } from '../api-service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-productdetails',
  imports: [],
  templateUrl: './productdetails.html',
  styleUrl: './productdetails.css',
})
export class Productdetails {
  product:any;
  constructor(private api: ApiService,private cdr: ChangeDetectorRef,private route: ActivatedRoute) {}
  ngOnInit(){
    let id = this.route.snapshot.paramMap.get('id');
    if(id){
      this.api.getFakeStoreItemById(id).subscribe((res: any) => {
        this.product = res;
        this.cdr.detectChanges();
      });
    }

  }
}
