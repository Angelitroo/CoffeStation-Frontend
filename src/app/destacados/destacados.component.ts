import { CurrencyPipe } from '@angular/common';
import { Component } from '@angular/core';
import { DESTACADOS } from '../datos/data';

// Carrusel "Los favoritos de la casa" al comienzo de la carta (GET /informes/ranking)
@Component({
  selector: 'app-destacados',
  imports: [CurrencyPipe],
  templateUrl: './destacados.component.html',
  styleUrl: './destacados.component.scss',
})
export class DestacadosComponent {
  destacados = DESTACADOS;
}
