import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-admin-products',
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-products.html',
  styleUrl: './admin-products.css',
})
export class AdminProducts {
  productos: Product[] = [];

  modalAbierto = false;
  editando = false;

  form: Product = {
    id: 0,
    nombre: '',
    descripcion: '',
    precio: 0,
    imagen: '',
    stock: 0
  };

  constructor(private productService: ProductService) {
    this.productos = this.productService.getProducts();
  }

  eliminar(id: number): void {
    this.productService.eliminarProducto(id);
    this.productos = this.productService.getProducts();
  }

  abrirModalAgregar(): void {
    this.editando = false;
    this.form = {
      id: 0,
      nombre: '',
      descripcion: '',
      precio: 0,
      imagen: '',
      stock: 0
    };
    this.modalAbierto = true;
  }

  abrirModalEditar(producto: Product): void {
    this.editando = true;
    this.form = { ...producto };
    this.modalAbierto = true;
  }

  cerrarModal(): void {
    this.modalAbierto = false;
  }

  guardar(): void {
    if (this.editando) {
      this.productService.editarProducto(this.form);
    } else {
      const nuevoId = this.productos.length
        ? Math.max(...this.productos.map(p => p.id)) + 1
        : 1;

      this.form.id = nuevoId;
      this.productService.agregarProducto(this.form);
    }

    this.productos = this.productService.getProducts();
    this.cerrarModal();
  }

  procesarImagen(event: any) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      this.form.imagen = reader.result as string;
    };
    reader.readAsDataURL(file);
  }

}
