import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ChatWidget } from '../../components/chat-widget/chat-widget';

@Component({
  selector: 'app-contacto',
  imports: [FormsModule, ChatWidget],
  templateUrl: './contacto.html',
  styleUrl: './contacto.css',
})
export class Contacto {
  nombre: string = '';
  apellido: string = '';
  correo: string = '';
  mensaje: string = '';

  enviarFormulario() {
    if (!this.nombre || !this.apellido || !this.correo || !this.mensaje) {
      alert("Por favor completa todos los campos.");
      return;
    }

    alert("Mensaje enviado correctamente. ¡Gracias por contactarnos!");
    
    this.nombre = '';
    this.apellido = '';
    this.correo = '';
    this.mensaje = '';    
  }
}
