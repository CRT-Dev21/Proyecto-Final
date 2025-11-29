import { Component } from '@angular/core';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { VentaService } from '../../services/venta.service';
import { Pedido } from '../../models/pedido.model';

@Component({
  selector: 'app-registrar-venta',
  imports: [FormsModule, CommonModule],
  templateUrl: './registrar-venta.html',
  styleUrl: './registrar-venta.css',
})
export class RegistrarVenta {
  busqueda: string = '';
  resultados: Product[] = [];
  carrito: { producto: Product; cantidad: number }[] = [];
  total = 0;

  constructor(
    private productService: ProductService,
    private ventaService: VentaService
  ) {}

  buscar() {
    const id = Number(this.busqueda);

    if (!isNaN(id) && id > 0) {
      const p = this.productService.getProductoById(id);
      this.resultados = p ? [p] : [];
    } else {
      this.resultados = this.productService.buscarPorNombre(this.busqueda);
    }
  }

  agregar(producto: Product) {
    const ya = this.carrito.find(x => x.producto.id === producto.id);

    if (ya) {
      ya.cantidad++;
    } else {
      this.carrito.push({ producto, cantidad: 1 });
    }

    this.calcularTotal();
  }

  cambiarCantidad(item: any, nuevaCantidad: number) {
    item.cantidad = nuevaCantidad;
    this.calcularTotal();
  }

  quitar(id: number) {
    this.carrito = this.carrito.filter(x => x.producto.id !== id);
    this.calcularTotal();
  }

  calcularTotal() {
    this.total = this.carrito.reduce(
      (sum, x) => sum + x.producto.precio * x.cantidad,
      0
    );
  }

  registrarVenta() {
    if (this.carrito.length === 0) return;

    const pedido: Pedido = {
      id: Date.now(),
      usuarioId: 1,
      fecha: new Date().toISOString(),
      total: this.total,
      items: this.carrito.map(c => ({ producto: c.producto, cantidad: c.cantidad }))
    };

    this.ventaService.registrarVenta(pedido);

    this.carrito.forEach(c =>
      this.productService.actualizarStock(c.producto.id, c.cantidad)
    );

    alert('Venta registrada exitosamente.');
    this.carrito = [];
    this.total = 0;
  }
}
