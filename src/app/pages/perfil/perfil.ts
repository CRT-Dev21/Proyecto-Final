import { Component, OnInit } from '@angular/core';
import { AuthService, User } from '../../services/auth.service';
import { OrderService } from '../../services/order.service';
import { Pedido } from '../../models/pedido.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-perfil',
  imports: [CommonModule],
  templateUrl: './perfil.html',
  styleUrl: './perfil.css',
})
export class Perfil implements OnInit {

  usuario: User | null = null;
  pedidosUsuario: Pedido[] = [];

  constructor(
    private authService: AuthService,
    private orderService: OrderService
  ) {}

  ngOnInit(): void {
    this.usuario = this.authService.obtenerUsuarioActual();

    if (this.usuario) {
      const pedidos = this.orderService.getPedidos();
      this.pedidosUsuario = pedidos.filter(p => p.usuarioId === this.usuario!.id);
    }
  }
}
