import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { contarEnCurso, PEDIDOS } from '../datos/data';
import { IconComponent } from '../icon/icon.component';
import { datosPagina } from './pagina';

// Layout del barista: rutas /barista/...
@Component({
  selector: 'app-menubarista',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, IconComponent],
  templateUrl: './menubarista.component.html',
  styleUrl: './menu.scss',
})
export class MenubaristaComponent {
  pagina = datosPagina();
  enCurso = contarEnCurso(PEDIDOS);
  menuAbierto = false;
}
