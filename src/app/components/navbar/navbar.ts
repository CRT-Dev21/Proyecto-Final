import { Component, HostListener } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [RouterModule, CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  userMenuOpen = false;

  constructor(private authService: AuthService, private router: Router) {}

  isLogged() {
    return this.authService.estaAutenticado();
  }

  esAdmin() {
    return this.authService.esAdmin();
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/catalogo']);
  }

  toggleUserMenu() {
    this.userMenuOpen = !this.userMenuOpen;
  }
}
