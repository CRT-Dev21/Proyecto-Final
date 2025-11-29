import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-galeria',
  imports: [CommonModule],
  templateUrl: './galeria.html',
  styleUrl: './galeria.css',
})
export class Galeria {
  imagenes = [
    { src: 'assets/galeria/foto1.jpg', titulo: 'Nuestra tienda' },
    { src: 'assets/galeria/foto2.jpg', titulo: 'Nuestra tienda' },
    { src: 'assets/galeria/foto3.jpg', titulo: 'Nuestra tienda' },
    { src: 'assets/galeria/foto4.jpg', titulo: 'Nuestra tienda' },
    { src: 'assets/galeria/foto5.jpg', titulo: 'Nuestra tienda' },
    { src: 'assets/galeria/foto6.jpg', titulo: 'Nuestra tienda' }
  ];

  modalAbierto = false;
  imagenSeleccionada = { src: '', titulo: '' };

  abrirModal(img: any) {
    this.imagenSeleccionada = img;
    this.modalAbierto = true;
  }

  cerrarModal() {
    this.modalAbierto = false;
  }
}
