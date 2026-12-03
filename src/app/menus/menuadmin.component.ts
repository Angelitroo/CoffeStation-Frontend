import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { contarEnCurso, PEDIDOS } from '../datos/data';
import { IconComponent } from '../icon/icon.component';
import { datosPagina } from './pagina';

// Layout del administrador: rutas /admin/...
@Component({
  selector: 'app-menuadmin',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, IconComponent],
  templateUrl: './menuadmin.component.html',
  styleUrl: './menu.scss',
})
export class MenuadminComponent {
  pagina = datosPagina();
  enCurso = contarEnCurso(PEDIDOS);
  menuAbierto = false;
}
