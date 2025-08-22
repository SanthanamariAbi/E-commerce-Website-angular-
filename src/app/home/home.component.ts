import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, OnDestroy {
  currentSlide: number = 0;
  images: string[] = ['assets/img1.jpg', 'assets/img2.jpg', 'assets/img3.jpg', 'assets/img4.jpg', 'assets/img5.jpg', 'assets/img6.jpg'];

  bestHospitals = [
    { name: 'Shifa Hospital', img: 'assets/hospital1.jpg', description: 'A leading hospital in the region.' },
    { name: 'Kauvery Hospital', img: 'assets/hospital2.jpg', description: 'Known for excellent cardiac care.' },
    { name: 'Royal Hospital', img: 'assets/hospital3.jpg', description: 'Providing top-notch healthcare services.' },
    { name: 'Krishna Hospital', img: 'assets/hospital4.jpg', description: 'Well-known for its trauma care.' },
    { name: 'Galaxy Hospital', img: 'assets/hospital5.jpg', description: 'Modern hospital with advanced facilities.' }
  ];

  bestScanCenters = [
    { name: 'Aarthi Scan Center', img: 'assets/scancenter1.jpg', description: 'Accurate and fast scanning services.' },
    { name: 'Rio Scan Center', img: 'assets/scancenter2.jpg', description: 'Reliable diagnostic services.' },
    { name: 'Medall Scan Center', img: 'assets/scancenter3.jpg', description: 'High-quality imaging services.' },
    { name: 'Krishna Scan Center', img: 'assets/scancenter4.jpg', description: 'Advanced scan technologies.' },
    { name: 'Bharat Scan Center', img: 'assets/scancenter5.jpg', description: 'Affordable and accurate scans.' }
  ];

  bestBeautyParlours = [
    { name: 'Mystic', img: 'assets/beautyparlour1.jpg', description: 'Luxurious beauty treatments.' },
    { name: 'Naturals', img: 'assets/beautyparlour2.jpg', description: 'Natural and organic beauty products.' },
    { name: 'Kalki', img: 'assets/beautyparlour3.jpg', description: 'Experienced beauticians for all needs.' },
    { name: 'Best', img: 'assets/beautyparlour4.jpg', description: 'Top-rated beauty parlour.' },
    { name: 'Abi Beauty-Parlour', img: 'assets/beautyparlour5.jpg', description: 'Personalized beauty services.' }
  ];

  bestMensSalons = [
    { name: 'Smart Plus+ Salon', img: 'assets/menssalon1.jpg', cartLink: '/cart', buyLink: '/buy', description: 'Trendy styles and grooming.' },
    { name: 'New Trend', img: 'assets/menssalon2.jpg', cartLink: '/cart', buyLink: '/buy', description: 'Up-to-date with the latest styles.' },
    { name: 'Men\'s Parlour', img: 'assets/menssalon3.jpg', cartLink: '/cart', buyLink: '/buy', description: 'Professional grooming services.' },
    { name: 'JJ Hair & Beauty Salon', img: 'assets/menssalon4.jpg', cartLink: '/cart', buyLink: '/buy', description: 'Expert haircuts and styling.' },
    { name: 'Shri Meera Men\'s Salon', img: 'assets/menssalon5.jpg', cartLink: '/cart', buyLink: '/buy', description: 'High-quality salon services.' }
  ];

  bestUnisexParlours = [
    { name: 'Lakme', img: 'assets/unisexparlour1.jpg', cartLink: '/cart', buyLink: '/buy', description: 'Versatile beauty and grooming.' },
    { name: 'Green Trends', img: 'assets/unisexparlour2.jpg', cartLink: '/cart', buyLink: '/buy', description: 'Eco-friendly beauty solutions.' },
    { name: 'Alayna Unisex Parlour', img: 'assets/unisexparlour3.jpg', cartLink: '/cart', buyLink: '/buy', description: 'Inclusive beauty treatments.' },
    { name: 'Adams', img: 'assets/unisexparlour4.jpg', cartLink: '/cart', buyLink: '/buy', description: 'Personalized beauty services.' },
    { name: 'Aashika Unisex Parlour', img: 'assets/unisexparlour5.jpg', cartLink: '/cart', buyLink: '/buy', description: 'Top-notch unisex services.' }
  ];

  private slideInterval: any;

  constructor(private router: Router) {}

  ngOnInit() {
    this.slideInterval = setInterval(() => {
      this.nextSlide();
    }, 3000); // Change slide every 3 seconds
  }

  ngOnDestroy() {
    if (this.slideInterval) {
      clearInterval(this.slideInterval); // Clear the interval when component is destroyed
    }
  }

  nextSlide() {
    if (this.currentSlide >= this.images.length - 1) {
      this.currentSlide = 0; // Reset to the first image after reaching the last image
    } else {
      this.currentSlide++;
    }
  }

  prevSlide() {
    if (this.currentSlide <= 0) {
      this.currentSlide = this.images.length - 1; // Show the last image if at the beginning
    } else {
      this.currentSlide--;
    }
  }

  goToSlide(index: number) {
    this.currentSlide = index;
  }

  navigateTo(path: string) {
    this.router.navigate([path]);
  }
}

