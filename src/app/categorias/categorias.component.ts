import { Component, input } from '@angular/core';
import { CATEGORIAS } from '../datos/data';

@Component({
  selector: 'app-categorias',
  templateUrl: './categorias.component.html',
  styleUrl: './categorias.component.scss',
})
export class CategoriasComponent {
  // data.gestionar (ADMIN, BARISTA): cambiar la disponibilidad de cada categoría
  gestionar = input(false);

  categorias = CATEGORIAS;
}
