import { Routes } from '@angular/router';
import { Catalogo } from './pages/catalogo/catalogo';
import { Login } from './pages/login/login';
import { Registro } from './pages/registro/registro';
import { Carrito } from './pages/carrito/carrito';
import { Perfil } from './pages/perfil/perfil';
import { adminGuard } from './guard/admin.guard';
import { AdminProducts } from './admin/admin-products/admin-products';
import { AdminOrders } from './admin/admin-orders/admin-orders';
import { RegistrarVenta } from './admin/registrar-venta/registrar-venta';
import { Ventas } from './admin/ventas/ventas';
import { VentaDetalle } from './admin/venta-detalle/venta-detalle';
import { Nosotros } from './pages/nosotros/nosotros';
import { Galeria } from './pages/galeria/galeria';
import { Contacto } from './pages/contacto/contacto';
import { Preguntas } from './pages/preguntas/preguntas';
import { ProductoDetalle } from './components/producto-detalle/producto-detalle';

export const routes: Routes = [
    { path: '', component: Catalogo, pathMatch: 'full' },
    { path: 'catalogo', component: Catalogo },
    { path: 'producto/:id', component: ProductoDetalle },
    { path: 'perfil', component: Perfil },
    {
        path: 'admin',
        canActivate: [adminGuard],
        children: [
            { path: 'productos', component: AdminProducts },
            { path: 'pedidos', component: AdminOrders },
            { path: "ventas/registrar", component: RegistrarVenta },
            { path: "ventas", component: Ventas },
            { path: 'ventas/detalle/:id', component: VentaDetalle },
        ],
    },

    { path: 'nosotros', component: Nosotros },
    { path: 'galeria', component: Galeria },
    { path: 'contacto', component: Contacto },
    { path: 'preguntas', component: Preguntas },
    { path: 'login', component: Login },
    { path: 'registro', component: Registro },
    { path: 'carrito', component: Carrito },
];
