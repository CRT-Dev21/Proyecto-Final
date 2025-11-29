import { CommonModule, DatePipe } from '@angular/common';
import { Component } from '@angular/core';
import { VentaService } from '../../services/venta.service';
import { Pedido } from '../../models/pedido.model';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ventas',
  imports: [DatePipe, CommonModule, RouterModule, FormsModule],
  templateUrl: './ventas.html',
  styleUrl: './ventas.css',
})
export class Ventas {
  ventasFiltradas: Pedido[] = [];
  totalFiltrado: number = 0;

  fechaInicio: string = "";
  fechaFin: string = "";

  constructor(
    private ventaService: VentaService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cargarVentasDeHoy();
  }

  private cargarVentasDeHoy() {
    const hoy = new Date().toISOString().slice(0, 10);

    const todas = this.ventaService.obtenerTodasLasVentas();

    this.ventasFiltradas = todas.filter(
      v => v.fecha.slice(0, 10) === hoy
    );

    this.calcularTotal();
  }

  filtrar() {
    const todas = this.ventaService.obtenerTodasLasVentas();

    const inicio = this.fechaInicio ? new Date(this.fechaInicio) : null;
    const fin = this.fechaFin ? new Date(this.fechaFin) : null;

    if (!inicio || !fin) {
      alert("Selecciona ambas fechas");
      return;
    }

    this.ventasFiltradas = todas.filter(v => {
      const fv = new Date(v.fecha);
      return fv >= inicio && fv <= fin;
    });

    this.calcularTotal();
  }

  calcularTotal() {
    this.totalFiltrado = this.ventasFiltradas
      .reduce((sum, v) => sum + v.total, 0);
  }

  verDetalle(id: number) {
    this.router.navigate(['/ventas/detalle/', id]);
  }
}
