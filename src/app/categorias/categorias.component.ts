import { Component, inject } from '@angular/core';
import { SesionService } from '../servicios/sesion.service';
import { CATEGORIAS } from '../datos/data';

@Component({
  selector: 'app-categorias',
  templateUrl: './categorias.component.html',
  styleUrl: './categorias.component.scss',
})
export class CategoriasComponent {
  private sesion = inject(SesionService);
  rol = this.sesion.rol;
  categorias = CATEGORIAS;
}
