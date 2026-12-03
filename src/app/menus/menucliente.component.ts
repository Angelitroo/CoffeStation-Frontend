import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { contarEnCurso, PEDIDOS_CLIENTE } from '../datos/data';
import { IconComponent } from '../icon/icon.component';
import { datosPagina } from './pagina';

// Layout del cliente: rutas /cliente/...
@Component({
  selector: 'app-menucliente',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, IconComponent],
  templateUrl: './menucliente.component.html',
  styleUrl: './menu.scss',
})
export class MenuclienteComponent {
  pagina = datosPagina();
  enCurso = contarEnCurso(PEDIDOS_CLIENTE);
  menuAbierto = false;
}
