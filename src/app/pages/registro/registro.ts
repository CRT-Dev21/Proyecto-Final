import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-registro',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})
export class Registro {
nombre: string = '';
  correo: string = '';
  password: string = '';
  errorMsg: string = '';
  successMsg: string = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  registrar() {
    this.errorMsg = '';
    this.successMsg = '';

    if (!this.nombre || !this.correo || !this.password) {
      this.errorMsg = 'Todos los campos son obligatorios.';
      return;
    }

    const ok = this.authService.registrar(this.nombre, this.correo, this.password);

    if (!ok) {
      this.errorMsg = 'El correo ya está registrado.';
      return;
    }

    this.successMsg = 'Registro exitoso. Ahora puedes iniciar sesión.';

    this.nombre = '';
    this.correo = '';
    this.password = '';

    setTimeout(() => this.router.navigate(['/login']), 1500);
  }
}