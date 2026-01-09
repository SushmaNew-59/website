/*import { Routes } from '@angular/router';



import {WebsiteLandingPageComponent } from './website-landing-page/website-landing-page.component';
import { HomeComponent } from './pages/home/home.component';


export const routes: Routes = [

 { path:'', component: WebsiteLandingPageComponent },
 {path:'home',component:HomeComponent},

];*/


import { Routes } from '@angular/router';

import { WebsiteLandingPageComponent } from './website-landing-page/website-landing-page.component';
import { HomeComponent } from './pages/home/home.component';
import { ContactComponent } from './pages/contact/contact.component';
import { ProductComponent } from './pages/product/product.component';
import { IndustriesComponent } from './pages/industries/industries.component';
import { CompanyComponent } from './pages/company/company.component';

export const routes: Routes = [
  {
    path: '',
    component: WebsiteLandingPageComponent,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' }, // ✅ auto load home
      { path: 'home', component: HomeComponent },
      { path: 'contact', component: ContactComponent },
      {path:'product',component:ProductComponent},
      {path:'industries',component:IndustriesComponent},
      {path:'company',component:CompanyComponent},
    ]
  }
];
