import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from "../shared/layouts/header/header.component";
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-unisex-parlour',
  standalone: true,
  imports: [RouterModule, HeaderComponent, CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './unisex-parlour.component.html',
  styleUrls: ['./unisex-parlour.component.css']
})
export class UnisexParlourComponent implements OnInit {
  unisexParlours = [
    {
      id: 1,
      name: 'Style Unisex Salon',
      img: 'assets/unisexparlour1.jpg',
      location: 'Thirunelveli',
      specialty: 'Haircut, Hair Coloring',
      services: ['Haircut', 'Hair Coloring', 'Facial'],
      cartLink: '/cart',
      buyLink: '/book-now'
    },
    {
      id: 2,
      name: 'Urban Unisex Parlour',
      img: 'assets/unisexparlour2.jpg',
      location: 'Thirunelveli',
      specialty: 'Manicure, Pedicure',
      services: ['Manicure', 'Pedicure', 'Waxing'],
      cartLink: '/cart',
      buyLink: '/book-now'
    },
    {
      id: 3,
      name: 'Elegance Unisex Spa',
      img: 'assets/unisexparlour3.jpg',
      location: 'Perumalpuram',
      specialty: 'Skin Treatment, Hair Spa',
      services: ['Skin Treatment', 'Hair Spa', 'Makeup'],
      cartLink: '/cart',
      buyLink: '/book-now'
    },
    {
      id: 4,
      name: 'Bliss Unisex Studio',
      img: 'assets/unisexparlour4.jpg',
      location: 'Palayamkottai',
      specialty: 'Body Massage, Hair Treatment',
      services: ['Body Massage', 'Hair Treatment', 'Facial'],
      cartLink: '/cart',
      buyLink: '/book-now'
    },
    {
      id: 5,
      name: 'Charm Unisex Parlour',
      img: 'assets/unisexparlour5.jpg',
      location: 'Palayamkottai',
      specialty: 'Hair Cut, Makeup',
      services: ['Hair Cut', 'Makeup', 'Threading'],
      cartLink: '/cart',
      buyLink: '/book-now'
    }
  ];

  selectedUnisexParlourId: number | null = null;
  showLocationMenu = false;
  filteredUnisexParlours = [...this.unisexParlours];

  ngOnInit() {
    // Any initialization logic can go here
  }

  showDetails(id: number) {
    this.selectedUnisexParlourId = id;
  }

  hideDetails() {
    this.selectedUnisexParlourId = null;
  }

  navigateTo(link: string) {
    window.location.href = link;
  }

  toggleLocationMenu() {
    this.showLocationMenu = !this.showLocationMenu;
  }

  filterByLocation(location: string) {
    this.filteredUnisexParlours = this.unisexParlours.filter(parlour => parlour.location === location);
    this.showLocationMenu = false; // Hide menu after selection
  }
}
