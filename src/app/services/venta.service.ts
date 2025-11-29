import { Injectable } from '@angular/core';
import { Pedido } from '../models/pedido.model';
import { Venta } from '../models/venta.model';

@Injectable({
    providedIn: 'root'
})
export class VentaService {
    private storageKey = 'ventas';

    constructor() { }

    private obtenerVentas(): Pedido[] {
        return JSON.parse(localStorage.getItem(this.storageKey) || '[]');
    }

    private guardarVentas(ventas: Pedido[]) {
        localStorage.setItem(this.storageKey, JSON.stringify(ventas));
    }

    registrarVenta(pedido: Pedido) {
        const ventas = this.obtenerVentas();
        ventas.push(pedido);
        this.guardarVentas(ventas);
    }

    getVentaById(id: number): Pedido | undefined {
        return this.obtenerVentas().find(v => v.id === id);
    }

    obtenerTotalPorFecha(fecha: string): number {
        return this.obtenerVentas()
            .filter(v => v.fecha.slice(0, 10) === fecha)
            .reduce((sum, v) => sum + v.total, 0);
    }

    obtenerTotalSemanal(): number {
        const ventas = this.obtenerVentas();
        const hoy = new Date();
        const hace7 = new Date();
        hace7.setDate(hoy.getDate() - 7);

        return ventas
            .filter(v => new Date(v.fecha) >= hace7)
            .reduce((sum, v) => sum + v.total, 0);
    }

    obtenerTotalMensual(): number {
        const ventas = this.obtenerVentas();
        const ahora = new Date();
        const mes = ahora.getMonth();
        const anio = ahora.getFullYear();

        return ventas
            .filter(v => {
                const f = new Date(v.fecha);
                return f.getMonth() === mes && f.getFullYear() === anio;
            })
            .reduce((sum, v) => sum + v.total, 0);
    }

    obtenerTodasLasVentas(): Pedido[] {
        return JSON.parse(localStorage.getItem(this.storageKey) || '[]');
    }
}