import { Component } from '@angular/core';
import { Pedido } from '../../models/pedido.model';
import { OrderService } from '../../services/order.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-orders',
  imports: [CommonModule],
  templateUrl: './admin-orders.html',
  styleUrl: './admin-orders.css',
})
export class AdminOrders {
  pedidos: Pedido[] = [];

  constructor(private orderService: OrderService) {
    this.pedidos = this.orderService.getPedidos();
  }
}
