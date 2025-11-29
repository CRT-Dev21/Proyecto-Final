import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class PurchaseService {

  private storageKey = 'historial-compras';

  constructor() {}

  private loadPurchases(): any[] {
    return JSON.parse(localStorage.getItem(this.storageKey) || '[]');
  }

  private savePurchases(data: any[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(data));
  }

  registrarCompra(usuarioId: number, productoId: number) {
    const compras = this.loadPurchases();
    compras.push({ usuarioId, productoId, fecha: new Date().toISOString() });
    this.savePurchases(compras);
  }

  usuarioComproProducto(usuarioId: number, productoId: number): boolean {
    const compras = this.loadPurchases();
    return compras.some(c => c.usuarioId === usuarioId && c.productoId === productoId);
  }
}