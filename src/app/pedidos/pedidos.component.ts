import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EstadobadgeComponent } from '../estadobadge/estadobadge.component';
import { IconComponent } from '../icon/icon.component';
import { Pedido } from '../models/Pedido';

@Component({
  selector: 'app-pedidos',
  imports: [RouterLink, CurrencyPipe, DatePipe, EstadobadgeComponent, IconComponent],
  templateUrl: './pedidos.component.html',
  styleUrl: './pedidos.component.scss',
})
export class PedidosComponent {
  // data.pedidos — GET /pedidos: un cliente solo ve los suyos
  pedidos = input.required<Pedido[]>();
  // data.eliminar (solo ADMIN): botón para eliminar el pedido
  eliminar = input(false);
}
