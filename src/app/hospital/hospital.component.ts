import { Component, OnInit, HostListener } from '@angular/core';
import { HeaderComponent } from "../shared/layouts/header/header.component";
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-hospital',
  standalone: true,
  imports: [RouterModule, HeaderComponent, CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './hospital.component.html',
  styleUrls: ['./hospital.component.css']
})
export class HospitalComponent implements OnInit {
  showLocationMenu = false;
  showAreaDialog = false;
  selectedCity: string | null = null;
  searchQuery: string = '';
  locationSearchQuery: string = '';
  filteredCities: string[] = [];
  selectedCityAreas: string[] = [];
  filteredHospitals: any[] = [];
  allCitiesVisible = false; // Track whether all cities are visible or not

  hospitals = [
    {
      name: 'Shifa Hospital',
      area: 'Kailasanathapuram',
      city: 'Thirunelveli Junction',
      specialty: 'Cardiology',
      description: 'Shifa Hospital is known for its state-of-the-art cardiology department, offering a range of cardiac services.',
      img: 'assets/hospital1.jpg',
      location: 'Thirunelveli'
    },
    {
      name: 'Kavery',
      area: 'Vanarapettai',
      city: 'Thirunelveli',
      specialty: 'Neurology',
      description: 'Kavery Hospital specializes in neurology, providing advanced treatments for neurological disorders.',
      img: 'assets/hospital2.jpg',
      location: 'Thirunelveli'
    },
    {
      name: 'Royal Hospital',
      area: 'Palayamkottai',
      city: 'Palayamkottai',
      specialty: 'Orthopedics',
      description: 'Royal Hospital is a leading orthopedic center, offering comprehensive care for bone and joint conditions.',
      img: 'assets/hospital3.jpg',
      location: 'Palayamkottai'
    },
    {
      name: 'Krishna Hospital',
      area: 'Palayamkottai',
      city: 'Thirunelveli',
      specialty: 'Pediatrics',
      description: 'Krishna Hospital provides specialized pediatric care with a focus on child health and well-being.',
      img: 'assets/hospital4.jpg',
      location: 'Palayamkottai'
    },
    {
      name: 'Galaxy Hospital',
      area: 'Raji Nagar',
      city: 'Perumalpuram',
      specialty: 'Oncology',
      description: 'Galaxy Hospital is renowned for its oncology department, offering cutting-edge cancer treatments.',
      img: 'assets/hospital5.jpg',
      location: 'Raji Nagar'
    }
  ];

  ngOnInit() {
    this.filteredHospitals = [...this.hospitals];
    this.filteredCities = this.getUniqueCities();
  }

  toggleLocationMenu() {
    this.showLocationMenu = !this.showLocationMenu;
  }

  searchHospitals() {
    const query = this.searchQuery.toLowerCase();
    this.filteredHospitals = this.hospitals.filter(hospital =>
      hospital.name.toLowerCase().includes(query) || 
      hospital.specialty.toLowerCase().includes(query)
    );
  }

  searchCity() {
    this.filteredCities = this.getUniqueCities().filter(city => 
      city.toLowerCase().includes(this.locationSearchQuery.toLowerCase())
    );
  }

  filterByLocation(location: string, event: Event) {
    event.preventDefault();
    this.selectedCity = location;
    this.selectedCityAreas = this.getAreasForCity(location);
    this.showLocationMenu = false;
    this.showAreaDialog = true;
  }

  filterByArea(area: string) {
    if (this.selectedCity) {
      this.filteredHospitals = this.hospitals.filter(
        hospital => hospital.location === this.selectedCity && hospital.area === area
      );
      this.showAreaDialog = false;
    }
  }

  getUniqueCities(): string[] {
    return Array.from(new Set(this.hospitals.map(hospital => hospital.location)));
  }

  getAreasForCity(city: string): string[] {
    return Array.from(new Set(this.hospitals.filter(hospital => hospital.location === city).map(hospital => hospital.area)));
  }

  closeAreaDialog() {
    this.showAreaDialog = false;
  }

  viewAllCities() {
    this.allCitiesVisible = !this.allCitiesVisible;
  }

  @HostListener('document:click', ['$event'])
  onClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
  
    // Check if the click was inside the location menu or search bar
    if (
      target.closest('.location-icon') ||
      target.closest('.location-menu') ||
      target.closest('.search-bar')
    ) {
      return; // Do nothing if clicked inside these elements
    }
  
    this.showLocationMenu = false;
  }
  
  }

