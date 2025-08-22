import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from "../shared/layouts/header/header.component";
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-mens-saloon',
  standalone: true,
  imports: [RouterModule, HeaderComponent, CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './mens-saloon.component.html',
  styleUrls: ['./mens-saloon.component.css'] // Corrected styleUrls property
})
export class MensSaloonComponent implements OnInit {

  mensSaloons = [
    {
      id: 1,
      name: 'Gentlemen\'s Grooming Club',
      img: 'assets/menssalon1.jpg',
      location: 'Thirunelveli',
      specialty: 'Haircut, Shaving',
      services: ['Haircut', 'Shaving', 'Facial'],
      
    },
    {
      id: 2,
      name: 'The Men\'s Lounge',
      img: 'assets/menssalon2.jpg',
      location: 'Perumalpura',
      specialty: 'Beard Trim, Hair Spa',
      services: ['Beard Trim', 'Hair Spa', 'Waxing'],
      
    },
    {
      id: 3,
      name: 'Elite Barber Shop',
      img: 'assets/menssalon3.jpg',
      location: 'Perumalpuram',
      specialty: 'Classic Shave, Hair Color',
      services: ['Classic Shave', 'Hair Color', 'Head Massage'],
      
    },
    {
      id: 4,
      name: 'Prestige Men\'s Salon',
      img: 'assets/menssalon4.jpg',
      location: 'Thirunelveli',
      specialty: 'Haircut, Beard Styling',
      services: ['Haircut', 'Beard Styling', 'Facial'],
     
    },
    {
      id: 5,
      name: 'Grooming Kings',
      img: 'assets/menssalon5.jpg',
      location: 'Palayamkottai',
      specialty: 'Hair Treatment, Shaving',
      services: ['Hair Treatment', 'Shaving', 'Threading'],
     
    }
  ];

  filteredMensSaloons = this.mensSaloons; // Initialize with all saloons
  selectedMensSaloonId: number | null = null;
  showLocationMenu = false;

  ngOnInit() {
    // Any initialization logic if needed
  }

  showDetails(id: number) {
    this.selectedMensSaloonId = id;
  }

  hideDetails() {
    this.selectedMensSaloonId = null;
  }

  navigateTo(link: string) {
    window.location.href = link;
  }

  toggleLocationMenu() {
    this.showLocationMenu = !this.showLocationMenu;
  }

  filterByLocation(location: string) {
    this.filteredMensSaloons = this.mensSaloons.filter(saloon => saloon.location === location);
    this.showLocationMenu = false; // Hide menu after selection
  }
}
