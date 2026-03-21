import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'app-galeria',
  imports: [CommonModule],
  templateUrl: './galeria.html',
  styleUrl: './galeria.css',
})
export class Galeria implements OnInit, OnDestroy {

  imagenes = [
    { src: 'assets/galeria/foto1.jpg', titulo: 'Nuestra tienda' },
    { src: 'assets/galeria/foto2.jpg', titulo: 'Nuestra tienda' },
    { src: 'assets/galeria/foto3.jpg', titulo: 'Nuestra tienda' },
    { src: 'assets/galeria/foto4.jpg', titulo: 'Nuestra tienda' },
    { src: 'assets/galeria/foto5.jpg', titulo: 'Nuestra tienda' },
    { src: 'assets/galeria/foto6.jpg', titulo: 'Nuestra tienda' },
  ];

  sliderIndex = 0;
  private intervalo: any;

  ngOnInit() {
    this.intervalo = setInterval(() => this.sliderSiguiente(), 4000);
  }

  ngOnDestroy() {
    clearInterval(this.intervalo);
  }

  sliderSiguiente() {
    this.sliderIndex = (this.sliderIndex + 1) % this.imagenes.length;
  }

  sliderAnterior() {
    this.sliderIndex =
      (this.sliderIndex - 1 + this.imagenes.length) % this.imagenes.length;
  }

  irASlide(index: number) {
    this.sliderIndex = index;
  }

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