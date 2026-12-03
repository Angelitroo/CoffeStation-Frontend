import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { IconComponent } from '../icon/icon.component';
import { NOMBRE_ROL, USUARIOS } from '../datos/data';
import { Rol } from '../models/Rol';

// Pantalla a la que va cada rol al iniciar sesión
const INICIO: Record<Rol, string> = {
  ADMIN: '/admin/dashboard',
  BARISTA: '/barista/pedidos',
  CLIENTE: '/cliente/pedidos',
};

@Component({
  selector: 'app-login',
  imports: [RouterLink, IconComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  private router = inject(Router);

  // Usuarios de prueba que se muestran bajo el formulario
  usuarios = USUARIOS;
  nombreRol = NOMBRE_ROL;

  error = signal(false);

  entrar(nombre: string, password: string): void {
    const usuario = USUARIOS.find((u) => u.nombre === nombre.trim() && u.password === password);
    if (usuario) {
      this.router.navigateByUrl(INICIO[usuario.rol]);
    } else {
      this.error.set(true);
    }
  }
}
