import { Component } from '@angular/core';
import { ItemCard } from "../item-card/item-card";
import { ApiService } from '../api-service';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-items',
  imports: [ItemCard],
  templateUrl: './items.html',
  styleUrl: './items.css',
})
export class Items {
  data:any[]=[];
  constructor(private apiService: ApiService,private cdr: ChangeDetectorRef){}
  ngOnInit(){
    this.apiService.getFakeStoreItems().subscribe((res: any) => {
      this.data = res;
      this.cdr.detectChanges();
    });
  }
}
