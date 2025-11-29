export interface Valoracion {
    usuarioId: number;
    estrellas: number;
    comentario: string;
    fecha: string;
}

export interface Product {
    id: number;
    nombre: string;
    descripcion: string;
    precio: number;
    imagen: string;
    stock: number;
    valoraciones?: Valoracion[];   
    promedio?: number;    
}
