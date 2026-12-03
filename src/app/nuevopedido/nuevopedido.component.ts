import { CurrencyPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { PEDIDO_EJEMPLO, PRODUCTOS } from '../datos/data';
import { CartaComponent } from '../carta/carta.component';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-nuevopedido',
  imports: [CurrencyPipe, IconComponent, CartaComponent],
  templateUrl: './nuevopedido.component.html',
  styleUrl: './nuevopedido.component.scss',
})
export class NuevopedidoComponent {
  // data.cliente: el cliente pide desde la carta; el barista, desde la tabla de productos
  cliente = input(false);

  productos = PRODUCTOS;
  ticket = PEDIDO_EJEMPLO;
}
