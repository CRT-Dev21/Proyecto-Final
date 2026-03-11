import { Component } from '@angular/core';

@Component({
  selector: 'app-chat-widget',
  imports: [],
  templateUrl: './chat-widget.html',
  styleUrl: './chat-widget.css',
})
export class ChatWidget {
  abierto = false;

  abrirChat() {
    // Abre el widget de Tawk.to programáticamente
    if ((window as any).Tawk_API) {
      (window as any).Tawk_API.maximize();
    }
  }
}
