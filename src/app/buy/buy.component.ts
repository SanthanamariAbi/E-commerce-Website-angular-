import { Component } from '@angular/core';
import { HeaderComponent } from "../shared/layouts/header/header.component";
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-buy',
  standalone: true,
  imports: [RouterModule, HeaderComponent, CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './buy.component.html',
  styleUrl: './buy.component.css'
})
export class BuyComponent {

  orderItems = [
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

  customer = {
    name: '',
    address: '',
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  };

  constructor() {
    this.updateTotal();
  }

  updateTotal() {
    this.total = this.orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  submitOrder() {
    // Process the order here
    alert('Order placed successfully!');
  }


}
