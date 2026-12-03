import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { SesionService } from '../servicios/sesion.service';
import { RouterLink } from '@angular/router';
import { ALERGENOS, CATEGORIAS, PRODUCTOS } from '../datos/data';
import { CartaComponent } from '../carta/carta.component';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-productos',
  imports: [RouterLink, CurrencyPipe, IconComponent, CartaComponent],
  templateUrl: './productos.component.html',
  styleUrl: './productos.component.scss',
})
export class ProductosComponent {
  private sesion = inject(SesionService);
  rol = this.sesion.rol;
  productos = PRODUCTOS;
  categorias = CATEGORIAS;
  alergenos = ALERGENOS;
}
