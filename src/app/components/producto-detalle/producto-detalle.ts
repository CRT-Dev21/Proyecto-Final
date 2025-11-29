import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { FormsModule } from '@angular/forms';
import { PurchaseService } from '../../services/purchase.service';

@Component({
  selector: 'app-producto-detalle',
  imports: [CommonModule, FormsModule],
  templateUrl: './producto-detalle.html',
  styleUrl: './producto-detalle.css',
})
export class ProductoDetalle {
  producto: any;
  estrellas = 5;
  comentario = '';

  mostrarFormulario = false;
  usuarioPuedeValorar = false;

  yaValoro: boolean = false;
  puedeMostrarBotonValorar: boolean = false;
  puedeMostrarMensajeNoComprado: boolean = false;


  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cart: CartService,
    public auth: AuthService,
    private compras: PurchaseService
  ){}

  ngOnInit() {
  const id = Number(this.route.snapshot.paramMap.get('id'));
  this.producto = this.productService.getProductoById(id);

  const user = this.auth.obtenerUsuarioActual();
  if (user) {

    this.usuarioPuedeValorar = this.compras.usuarioComproProducto(user.id, id);

    this.yaValoro = this.producto.valoraciones?.some(
      (v: any) => v.usuarioId === user.id
    ) || false;

    this.puedeMostrarBotonValorar =
      this.usuarioPuedeValorar &&
      !this.yaValoro &&
      !this.mostrarFormulario;

    this.puedeMostrarMensajeNoComprado =
      !this.usuarioPuedeValorar &&
      !this.yaValoro &&
      this.auth.estaAutenticado();
  }
}

  agregarAlCarrito() {
    if (!this.auth.estaAutenticado()) return;
    this.cart.addToCart(this.producto);
    alert("Producto agregado");
  }

  mostrarFormValoracion() {
  this.mostrarFormulario = true;
  this.puedeMostrarBotonValorar = false;
}


  guardarValoracion() {
  const user = this.auth.obtenerUsuarioActual();
  if (!user) return;

  this.productService.agregarValoracion(this.producto.id, {
    usuarioId: user.id,
    estrellas: this.estrellas,
    comentario: this.comentario,
    fecha: new Date().toLocaleDateString()
  });

  this.producto = this.productService.getProductoById(this.producto.id)!;

  this.yaValoro = true;
  this.usuarioPuedeValorar = false;
  this.puedeMostrarBotonValorar = false;

  this.mostrarFormulario = false;

  this.comentario = '';

  alert('Gracias por tu valoración');
}

}
