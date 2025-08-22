import { Component, OnInit, HostListener } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-scan-center',
  standalone: true,
  imports: [RouterModule, CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './scan-center.component.html',
  styleUrls: ['./scan-center.component.css']
})
export class ScanCenterComponent implements OnInit {
  showLocationMenu = false;
  showAreaDialog = false;
  selectedCity: string | null = null;
  selectedScanCenterId: number | null = null;  // Ensure this is declared
  searchQuery: string = '';  // Add this property
  filteredCities: string[] = [];
  selectedCityAreas: string[] = [];
  filteredScanCenters: any[] = [];
  allCitiesVisible = false; // Track whether all cities are visible or not

  scanCenters = [
    {
      id: 1,
      name: 'ABC Scan Center',
      location: 'Palayamkottai',
      specialty: 'Type A',
      scans: ['Scan 1', 'Scan 2'],
      img: 'assets/scancenter1.jpg',
      area: 'HighGround'
    },
    {
      id: 2,
      name: 'XYZ Scan Center ',
      location: 'Thirunelveli',
      specialty: 'Type B',
      scans: ['Scan 3', 'Scan 4'],
      img: 'assets/scancenter2.jpg',
      area: 'Town'
    },
    {
    id: 3,
      name: 'MedAll Scan Centers ',
      location: 'Thirunelveli',
      specialty: 'Type B',
      scans: ['Scan 3', 'Scan 4'],
      img: 'assets/scancenter3.jpg',
      area: 'Junction'
  },
  {id: 4,
    name: 'best  Scan Center ',
    location: 'Palayamkottai',
    specialty: 'Type B',
    scans: ['Scan 3', 'Scan 4'],
    img: 'assets/scancenter4.jpg',
    area: 'Tower'
  },

  {
    id: 5,
      name: 'Bharat Scan Center ',
      location: 'Perumalpuram',
      specialty: 'Type B',
      scans: ['Scan 3', 'Scan 4'],
      img: 'assets/scancenter5.jpg',
      area: 'Raji nagar'
  }

  ];

  ngOnInit() {
    this.filteredScanCenters = [...this.scanCenters];
    this.filteredCities = this.getUniqueCities();
  }

  toggleLocationMenu() {
    this.showLocationMenu = !this.showLocationMenu;
  }

  searchCity() {
    const query = this.searchQuery.toLowerCase();
    this.filteredScanCenters = this.scanCenters.filter(scanCenter =>
      scanCenter.name.toLowerCase().includes(query) ||
      scanCenter.specialty.toLowerCase().includes(query)
    );
  }

  filterByLocation(location: string) {
    this.selectedCity = location;
    this.selectedCityAreas = this.getAreasForCity(location);
    this.showLocationMenu = false;
    this.showAreaDialog = true;
  }

  filterByArea(area: string) {
    if (this.selectedCity) {
      this.filteredScanCenters = this.scanCenters.filter(
        scanCenter => scanCenter.location === this.selectedCity && scanCenter.area === area
      );
      this.showAreaDialog = false;
    }
  }

  getUniqueCities(): string[] {
    return Array.from(new Set(this.scanCenters.map(scanCenter => scanCenter.location)));
  }

  getAreasForCity(city: string): string[] {
    return Array.from(new Set(this.scanCenters.filter(scanCenter => scanCenter.location === city).map(scanCenter => scanCenter.area)));
  }

  closeAreaDialog() {
    this.showAreaDialog = false;
  }

  viewAllCities() {
    this.allCitiesVisible = !this.allCitiesVisible;
    if (this.allCitiesVisible) {
      this.filteredCities = this.getUniqueCities();
    } else {
      this.filteredCities = this.getUniqueCities().slice(0, 3);
    }
  }

  selectScanCenter(id: number) {
    this.selectedScanCenterId = id;
  }

  deselectScanCenter() {
    this.selectedScanCenterId = null;
  }

  @HostListener('document:click', ['$event'])
  onClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (!target.closest('.location-icon') && !target.closest('.location-menu') && !target.closest('.search-bar')) {
      this.showLocationMenu = false;
    }
  }
}