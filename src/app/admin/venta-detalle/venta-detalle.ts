import { Component } from '@angular/core';
import { Pedido } from '../../models/pedido.model';
import { ActivatedRoute } from '@angular/router';
import { VentaService } from '../../services/venta.service';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'app-venta-detalle',
  imports: [DatePipe, CommonModule],
  templateUrl: './venta-detalle.html',
  styleUrl: './venta-detalle.css',
})
export class VentaDetalle {
  venta!: Pedido | undefined;

  constructor(
    private route: ActivatedRoute,
    private ventaService: VentaService
  ) {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.venta = this.ventaService.getVentaById(id);
  }
}
