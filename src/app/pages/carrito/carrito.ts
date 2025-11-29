import { Component, OnInit } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../services/order.service';
import { Pedido } from '../../models/pedido.model';
import { ProductService } from '../../services/product.service';
import { PurchaseService } from '../../services/purchase.service';

@Component({
  selector: 'app-carrito',
  imports: [CommonModule],
  templateUrl: './carrito.html',
  styleUrl: './carrito.css',
})
export class Carrito implements OnInit {

  cart: any[] = [];
  total: number = 0;

  constructor(
    private cartService: CartService,
    private authService: AuthService,
    private orderService: OrderService,
    private productService: ProductService,
    private purchaseService: PurchaseService,
    private router: Router
  ) { }

  ngOnInit(): void {
    if (!this.authService.estaAutenticado()) {
      this.router.navigate(['/login']);
      return;
    }

    this.loadCart();
  }

  loadCart() {
    this.cart = this.cartService.getCart();
    this.total = this.cartService.getTotal();
  }

  updateQuantity(productId: number, event: any) {
    const quantity = Number(event.target.value);
    this.cartService.updateQuantity(productId, quantity);
    this.loadCart();
  }

  removeItem(productId: number) {
    this.cartService.removeFromCart(productId);
    this.loadCart();
  }

  checkout() {
    const usuario = this.authService.obtenerUsuarioActual();
    if (!usuario) return;

    this.cart.forEach(item => {
      this.productService.actualizarStock(item.product.id, item.quantity);
    });

    this.cart.forEach(item => {
      this.purchaseService.registrarCompra(usuario.id, item.product.id);
    });

    const pedido: Pedido = {
      id: Date.now(),
      usuarioId: usuario.id,
      fecha: new Date().toLocaleString(),
      total: this.total,
      items: this.cart.map(item => ({
        producto: item.product,
        cantidad: item.quantity
      }))
    };

    this.orderService.guardarPedido(pedido);

    alert('Compra realizada con éxito.');
    this.cartService.clearCart();
    this.loadCart();
  }

}
