import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  correo: string = '';
  password: string = '';
  errorMsg: string = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  iniciarSesion() {
    const ok = this.authService.login(this.correo, this.password);

    if (!ok) {
      this.errorMsg = 'Correo o contraseña incorrectos.';
      return;
    }

    this.errorMsg = '';

    if(this.authService.esAdmin()){
      this.router.navigate(['/admin/pedidos']);
    } else {
      this.router.navigate(['/catalogo']);
    }
  }
}
