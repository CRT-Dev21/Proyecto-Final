import { Product } from "./product.model";

export interface Pedido {
  id: number;
  usuarioId: number;
  fecha: string;
  total: number;
  items: {
    producto: Product;
    cantidad: number;
  }[];
}
