import { Injectable } from '@angular/core';
import { Product, Valoracion } from '../models/product.model';

@Injectable({
    providedIn: 'root'
})
export class ProductService {

    private storageKey = 'productos-creados';
    private products: Product[] = [];

    private productosDefault: Product[] = [
        { id: 1, nombre: 'Plumón Sharpie punta fina negro',
            descripcion: 'Plumón indeleble de punta fina color negro.',
            precio: 22, imagen: 'assets/img/plumon-sharpie-negro.jpg', stock: 30 },
        { id: 2, nombre: 'Libreta Estrella chica',
            descripcion: 'Libreta chica de la marca Estrella, ideal para notas.',
            precio: 18, imagen: 'assets/img/libreta-estrella-chica.jpg', stock: 25 },
        { id: 3, nombre: 'Plumón para pizarrón Sharpie rojo',
            descripcion: 'Plumón para pizarrón de tinta roja, punta cónica.',
            precio: 28, imagen: 'assets/img/plumon-pizarron-sharpie-rojo.jpg', stock: 20 },
        { id: 4, nombre: 'Lápiz de madera color negro',
            descripcion: 'Lápiz de grafito HB con cuerpo negro.',
            precio: 6, imagen: 'assets/img/lapiz-madera-negro.jpg', stock: 100 },
        { id: 5, nombre: 'Sacapuntas rojo',
            descripcion: 'Sacapuntas plástico color rojo de un orificio.',
            precio: 5, imagen: 'assets/img/sacapuntas-rojo.jpg', stock: 60 },
        { id: 6, nombre: 'Pluma negra retráctil',
            descripcion: 'Pluma de tinta negra con mecanismo de botón.',
            precio: 10, imagen: 'assets/img/pluma-negra-boton.jpg', stock: 70 },
        { id: 7, nombre: 'Lápiz doble MAE',
            descripcion: 'Lápiz escolar con puntas azul y roja.',
            precio: 8, imagen: 'assets/img/lapiz-doble-punta.jpg', stock: 45 },
        { id: 8, nombre: 'Lápices de colores MAE 24 piezas',
            descripcion: 'Caja de 24 lápices de colores marca MAE.',
            precio: 55, imagen: 'assets/img/colores-mae-24.jpg', stock: 18 },
        { id: 9, nombre: 'Cinta Tuck grande blanca',
            descripcion: 'Cinta adhesiva grande marca Tuck, color blanco.',
            precio: 25, imagen: 'assets/img/cinta-tuck-grande-blanca.jpg', stock: 30 },
        { id: 10, nombre: 'Cinta transparente pequeña',
            descripcion: 'Cinta adhesiva pequeña transparente.',
            precio: 8, imagen: 'assets/img/cinta-transparente-pequena.jpg', stock: 50 },
        { id: 11, nombre: 'Lápices de colores Prismacolor 24 piezas',
            descripcion: 'Set de 24 lápices de colores Prismacolor.',
            precio: 120, imagen: 'assets/img/prismacolor-24.jpg', stock: 15 },
        { id: 12, nombre: 'Sacapuntas amarillo',
            descripcion: 'Sacapuntas escolar color amarillo.',
            precio: 5, imagen: 'assets/img/sacapuntas-amarillo.jpg', stock: 55 },
        { id: 13, nombre: 'Pinturas Politec chicas',
            descripcion: 'Pinturas escolares Politec presentación chica.',
            precio: 38, imagen: 'assets/img/pinturas-politec-chicas.jpg', stock: 22 },
        { id: 14, nombre: 'Marcatextos Highlighter',
            descripcion: 'Marcatextos fluorescente marca Highlighter.',
            precio: 12, imagen: 'assets/img/marcatextos-highlighter.jpg', stock: 40 },
        { id: 15, nombre: 'Goma Pelikan',
            descripcion: 'Borrador escolar marca Pelikan.',
            precio: 7, imagen: 'assets/img/goma-pelikan.jpg', stock: 80 },
        { id: 16, nombre: 'Calculadora científica MAE',
            descripcion: 'Calculadora científica funcional marca MAE.',
            precio: 145, imagen: 'assets/img/calculadora-mae.jpg', stock: 12 },
        { id: 17, nombre: 'Libreta profesional U-PAK 100 hojas',
            descripcion: 'Libreta profesional de 100 hojas marca U-PAK.',
            precio: 28, imagen: 'assets/img/libreta-upak-100.jpg', stock: 26 },
        { id: 18, nombre: 'Plastilina Modelina 10 piezas',
            descripcion: 'Plastilina en barra Modelina con 10 piezas.',
            precio: 32, imagen: 'assets/img/plastilina-modelina-10.jpg', stock: 18 },
        { id: 19, nombre: 'Barra de plastilina POPULAR 200g',
            descripcion: 'Barra de plastilina 200 g marca Popular.',
            precio: 20, imagen: 'assets/img/plastilina-popular-200g.jpg', stock: 25 },
        { id: 20, nombre: 'Pinturas Vinci 10 frascos 25 ml',
            descripcion: 'Set de pinturas Vinci con 10 frascos de 25 ml.',
            precio: 60, imagen: 'assets/img/pinturas-vinci-10.jpg', stock: 14 },
        ];

    constructor() {
        this.cargarProductos();
    }

    private cargarProductos() {
        const stored = localStorage.getItem(this.storageKey);

        if (stored) {
            const productosCreados = JSON.parse(stored);

            this.products = [
                ...this.productosDefault,
                ...productosCreados
            ];
        } else {
            this.products = [...this.productosDefault];
        }
    }

    private saveToStorage() {
        const productosCreados = this.products.filter(p => p.id > this.productosDefault.length);
        localStorage.setItem(this.storageKey, JSON.stringify(productosCreados));
    }

    getProducts(): Product[] {
        return this.products;
    }

    buscarPorNombre(nombre: string): Product[] {
        const lower = nombre.toLowerCase();
        return this.products.filter(p => p.nombre.toLowerCase().includes(lower));
    }

    getProductoById(id: number): Product | undefined {
        return this.products.find(p => p.id === id);
    }

    actualizarStock(id: number, cantidad: number) {
        const p = this.products.find(x => x.id === id);
        if (p) {
            p.stock -= cantidad;
            this.saveToStorage();
        }
    }

    agregarProducto(producto: Product) {
        this.products.push(producto);
        this.saveToStorage();
    }

    editarProducto(producto: Product) {
        const index = this.products.findIndex(p => p.id === producto.id);
        if (index !== -1) {
            this.products[index] = producto;
            this.saveToStorage();
        }
    }

    eliminarProducto(id: number) {
        this.products = this.products.filter(p => p.id !== id);
        this.saveToStorage();
    }

    agregarValoracion(productId: number, valoracion: Valoracion) {
        const producto = this.getProductoById(productId);
        if (!producto) return;
  
        if (!producto.valoraciones) {
            producto.valoraciones = [];
        }
  
        producto.valoraciones.push(valoracion);
        this.recalcularPromedio(producto);
        this.saveToStorage();
    }

    private recalcularPromedio(producto: Product) {
        if (!producto.valoraciones || producto.valoraciones.length === 0) {
            producto.promedio = 0;
            return;
        }
  
        const suma = producto.valoraciones.reduce((acc, v) => acc + v.estrellas, 0);
        producto.promedio = +(suma / producto.valoraciones.length).toFixed(1);
    }
}
