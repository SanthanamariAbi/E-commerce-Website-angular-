// app.routes.ts
import { Routes } from '@angular/router';
import { NavbarComponent } from './navbar/navbar.component';
import { ContactUsComponent } from './contact-us/contact-us.component';
import { HomeComponent } from './home/home.component';
import { HospitalComponent } from './hospital/hospital.component';
import { ScanCenterComponent } from './scan-center/scan-center.component';
import { BeautyParlourComponent } from './beauty-parlour/beauty-parlour.component';
import { MensSaloonComponent } from './mens-saloon/mens-saloon.component';
import { UnisexParlourComponent } from './unisex-parlour/unisex-parlour.component';
import { PageNotFoundComponent } from './shared/layouts/page-not-found/page-not-found.component';
import { CartComponent } from './cart/cart.component';
import { BuyComponent } from './buy/buy.component';



export const routes: Routes = [
  {  path: 'pagenotfound', component: PageNotFoundComponent  },
  {  path: 'home', component: HomeComponent  },
  { path: 'navbar', component: NavbarComponent },
  { path: 'contact-us', component:ContactUsComponent},
  { path: 'hospital', component: HospitalComponent },
  { path: 'scan-center', component: ScanCenterComponent },
  { path: 'beauty-parlour', component: BeautyParlourComponent },
  { path: 'mens-saloon', component: MensSaloonComponent },
  { path: 'unisex-parlour', component: UnisexParlourComponent },
  { path: 'cart', component: CartComponent  },
  { path: 'buy', component: BuyComponent},
 
  { path: "", redirectTo: "home", pathMatch: "full" },
  { path: "", redirectTo: "navbar", pathMatch: "full" },
  { path: "", redirectTo: "hospital",pathMatch: "full"},
 
  
  {path:"**", component:PageNotFoundComponent}

 
  ];

