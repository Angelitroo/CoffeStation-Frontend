import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { IconComponent } from '../icon/icon.component';
import { NOMBRE_ROL, USUARIOS } from '../datos/data';
import { SesionService } from '../servicios/sesion.service';

@Component({
  selector: 'app-login',
  imports: [RouterLink, IconComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  private sesion = inject(SesionService);
  private router = inject(Router);

  // Usuarios de prueba que se muestran bajo el formulario
  usuarios = USUARIOS;
  nombreRol = NOMBRE_ROL;

  error = signal(false);

  entrar(nombre: string, password: string): void {
    if (this.sesion.login(nombre, password)) {
      this.router.navigateByUrl(this.sesion.inicio());
    } else {
      this.error.set(true);
    }
  }
}
