import { Injectable } from '@angular/core';

export interface User {
  id: number;
  nombre: string;
  correo: string;
  password: string;
  rol: 'cliente' | 'admin';
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private usuariosKey = 'usuarios';
  private usuarioActualKey = 'usuarioActual';

  constructor() {
    const usuariosGuardados = localStorage.getItem(this.usuariosKey);
    if (!usuariosGuardados) {
      const admin: User[] = [{
        id: 1,
        nombre: 'Administrador',
        correo: 'admin@papeleria.com',
        password: 'admin123',
        rol: 'admin'
      },
      {
        id: 2,
        nombre: 'Cesar',
        correo: 'cesar@papeleria.com',
        password: 'cesar123',
        rol: 'admin'
      },
      {
        id: 3,
        nombre: 'Oswaldo',
        correo: 'oswaldo@papeleria.com',
        password: 'oswaldo123',
        rol: 'admin'
      },
      {
        id: 4,
        nombre: 'Sandra',
        correo: 'sandra@papeleria.com',
        password: 'sandra123',
        rol: 'admin'
      }];
      localStorage.setItem(this.usuariosKey, JSON.stringify(admin));
    }
  }

  registrar(nombre: string, correo: string, password: string): boolean {
    const usuarios: User[] = this.obtenerUsuarios();

    const existe = usuarios.some(u => u.correo === correo);
    if (existe) return false;

    const nuevo: User = {
      id: usuarios.length + 1,
      nombre,
      correo,
      password,
      rol: 'cliente'
    };

    usuarios.push(nuevo);
    localStorage.setItem(this.usuariosKey, JSON.stringify(usuarios));
    return true;
  }

  login(correo: string, password: string): boolean {
    const usuarios: User[] = this.obtenerUsuarios();
    const usuario = usuarios.find(u => u.correo === correo && u.password === password);

    if (!usuario) return false;

    localStorage.setItem(this.usuarioActualKey, JSON.stringify(usuario));
    return true;
  }

  logout() {
    localStorage.removeItem(this.usuarioActualKey);
  }
  
  obtenerUsuarios(): User[] {
    return JSON.parse(localStorage.getItem(this.usuariosKey) || '[]');
  }

  obtenerUsuarioActual(): User | null {
    const u = localStorage.getItem(this.usuarioActualKey);
    return u ? JSON.parse(u) : null;
  }

  estaAutenticado(): boolean {
    return this.obtenerUsuarioActual() != null;
  }

  esAdmin(): boolean {
    const u = this.obtenerUsuarioActual();
    return u?.rol === 'admin';
  }

}
