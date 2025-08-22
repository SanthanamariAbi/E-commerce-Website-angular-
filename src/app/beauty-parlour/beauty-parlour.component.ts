import { Component } from '@angular/core';
import { HeaderComponent } from "../shared/layouts/header/header.component";
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-beauty-parlour',
  standalone: true,
  imports: [RouterModule, HeaderComponent, CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './beauty-parlour.component.html',
  styleUrl: './beauty-parlour.component.css'
})
export class BeautyParlourComponent {
  showLocationMenu = false;
  selectedBeautyParlourId: number | null = null;

  beautyParlours = [
    {
      id: 1,
      name: 'Glamour Beauty Lounge',
      img: 'assets/beautyparlour1.jpg',
      location: 'Thirunelveli',
      specialty: 'Hair Styling',
      services: ['Hair Cut', 'Coloring', 'Styling']
      
    },
    {
      id: 2,
      name: 'Elegant Salon',
      img: 'assets/beautyparlour2.jpg',
      location: 'Palayamkottai',
      specialty: 'Facial Treatments',
      services: ['Facials', 'Peels', 'Masks']
     
    },
    {
      id: 3,
      name: 'Beauty Bliss',
      img: 'assets/beautyparlour3.jpg',
      location: 'Perumalpuram',
      specialty: 'Manicure & Pedicure',
      services: ['Manicure', 'Pedicure', 'Nail Art']
    },
    {
      id: 4,
      name: 'Radiance Spa',
      img: 'assets/beautyparlour4.jpg',
      location: 'Thirunelveli',
      specialty: 'Massage Therapy',
      services: ['Deep Tissue Massage', 'Aromatherapy']
    },
    {
      id: 5,
      name: 'Chic Beauty Studio',
      img: 'assets/beautyparlour5.jpg',
      location: 'Palayamkottai',
      specialty: 'Makeup Services',
      services: ['Bridal Makeup', 'Party Makeup']
      
    }
  ];

  filteredBeautyParlours = [...this.beautyParlours]; // Initialize with all beauty parlours

  toggleLocationMenu() {
    this.showLocationMenu = !this.showLocationMenu;
  }

  navigateTo(link: string) {
    // Implement navigation logic here
  }

  filterByLocation(location: string) {
    this.filteredBeautyParlours = this.beautyParlours.filter(parlour => parlour.location === location);
    this.showLocationMenu = false; // Close the menu after selection
  }

  showDetails(id: number) {
    this.selectedBeautyParlourId = id;
  }

  hideDetails() {
    this.selectedBeautyParlourId = null;
  }
}