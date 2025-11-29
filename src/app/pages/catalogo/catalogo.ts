import { Component } from '@angular/core';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-catalogo',
  imports: [CommonModule, FormsModule],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.css',
})
export class Catalogo {

  productos: Product[] = [];
  terminoBusqueda: string = "";
  productosOriginales: Product[] = [];

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.productosOriginales = this.productService.getProducts();
    this.productos = [...this.productosOriginales];
  }

  filtrar() {
    if (this.terminoBusqueda.trim() === "") {
      this.productos = [...this.productosOriginales];
      return;
    }

    this.productos = this.productService.buscarPorNombre(this.terminoBusqueda);
  }

  agregarAlCarrito(producto: Product) {
    if (!this.authService.estaAutenticado()) {
      this.router.navigate(['/login']);
      return;
    }

    this.cartService.addToCart(producto);
    alert('Producto agregado al carrito');
  }

  verDetalle(id: number) {
    this.router.navigate(['/producto', id]);
  }
}
