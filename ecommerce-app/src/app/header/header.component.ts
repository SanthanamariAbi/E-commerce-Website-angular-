// header.component.ts

import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  // You can add logic here for handling user profile data, authentication status, etc.
  constructor(private router: Router) {}

  navigateToCart() {
    this.router.navigate(['/cart']); // Navigate to the cart page
  }
}
