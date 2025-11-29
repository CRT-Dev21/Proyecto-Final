import { Injectable } from '@angular/core';
import { Pedido } from '../models/pedido.model';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  private pedidosKey = 'pedidos';

  constructor() {}

  getPedidos(): Pedido[] {
    return JSON.parse(localStorage.getItem(this.pedidosKey) || '[]');
  }

  guardarPedido(pedido: Pedido) {
    const pedidos = this.getPedidos();
    pedidos.push(pedido);
    localStorage.setItem(this.pedidosKey, JSON.stringify(pedidos));
  }
}
