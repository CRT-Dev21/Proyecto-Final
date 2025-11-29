import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cart: { product: Product; quantity: number }[] = [];

  constructor() {}

  getCart() {
    return this.cart;
  }

  addToCart(product: Product) {
    const item = this.cart.find(i => i.product.id === product.id);

    if (item) {
      item.quantity++;
    } else {
      this.cart.push({ product, quantity: 1 });
    }
  }

  removeFromCart(productId: number) {
    this.cart = this.cart.filter(item => item.product.id !== productId);
  }

  updateQuantity(productId: number, quantity: number) {
    const item = this.cart.find(i => i.product.id === productId);
    if (item) {
      item.quantity = quantity;
    }
  }

  clearCart() {
    this.cart = [];
  }

  getTotal() {
    return this.cart.reduce(
      (acc, item) => acc + item.product.precio * item.quantity,
      0
    );
  }
}
