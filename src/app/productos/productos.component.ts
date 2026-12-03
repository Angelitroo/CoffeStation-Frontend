import { CurrencyPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ALERGENOS, CATEGORIAS, PRODUCTOS } from '../datos/data';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-productos',
  imports: [RouterLink, CurrencyPipe, IconComponent],
  templateUrl: './productos.component.html',
  styleUrl: './productos.component.scss',
})
export class ProductosComponent {
  // data.editar (solo ADMIN): columna para editar y dar de baja
  editar = input(false);

  productos = PRODUCTOS;
  categorias = CATEGORIAS;
  alergenos = ALERGENOS;
}
