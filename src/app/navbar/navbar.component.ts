import { Component } from '@angular/core';
import { HeaderComponent } from "../shared/layouts/header/header.component";
import { Router, RouterModule } from '@angular/router';
@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [HeaderComponent, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {

  constructor(private router: Router) {}

  navigateTo(path:string) {
    this.router.navigate([path]);
  }

}
