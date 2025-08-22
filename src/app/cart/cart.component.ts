import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from "../shared/layouts/header/header.component";
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [RouterModule, HeaderComponent, CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent {
  cartItems = [
    {
      id: 1,
      name: 'Gentlemen\'s Grooming Club',
      img: 'assets/menssalon1.jpg',
      price: 1500,
      quantity: 1
    },
    {
      id: 2,
      name: 'Style Unisex Salon',
      img: 'assets/unisexparlour1.jpg',
      price: 1200,
      quantity: 2
    }
  ];

  total: number = 0;

  constructor() {
    this.updateTotal();
  }

  updateTotal() {
    this.total = this.cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  removeItem(id: number) {
    this.cartItems = this.cartItems.filter(item => item.id !== id);
    this.updateTotal();
  }

  checkout() {
    // Navigate to checkout page or handle checkout process
    alert('Proceeding to checkout!');
  }

}
