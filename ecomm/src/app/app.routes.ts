import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Products } from './products/products'; 
import { Contactus } from './contactus/contactus';
import { Items } from './items/items';
import { Productdetails } from './productdetails/productdetails';

export const routes: Routes = [
    {
        path: '',component:Home
    },
    {
        path:'products',component:Products
    },
    {
        path:'contactus',component:Contactus   
    },
    {
        path:'Items',component:Items    
    },
    {
        path:'Productdetails/:id',component:Productdetails
    }

];

