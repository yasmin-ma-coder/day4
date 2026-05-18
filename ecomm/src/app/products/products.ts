import { Component } from '@angular/core';
import { Card } from "../card/card";
import { productsData } from '../data';

@Component({
  selector: 'app-products',
  imports: [Card],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  data=productsData;
}
