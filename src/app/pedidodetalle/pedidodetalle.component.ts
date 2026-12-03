import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EstadobadgeComponent } from '../estadobadge/estadobadge.component';
import { IconComponent } from '../icon/icon.component';
import { Pedido } from '../models/Pedido';

@Component({
  selector: 'app-pedidodetalle',
  imports: [RouterLink, CurrencyPipe, DatePipe, EstadobadgeComponent, IconComponent],
  templateUrl: './pedidodetalle.component.html',
  styleUrl: './pedidodetalle.component.scss',
})
export class PedidodetalleComponent {
  // :id de la ruta y data.pedidos / data.cambiarEstado (withComponentInputBinding)
  id = input<string>();
  pedidos = input.required<Pedido[]>();
  cambiarEstado = input(false);

  // GET /pedidos/{id}: un CLIENTE solo puede ver los propios
  pedido = computed(() => this.pedidos().find((p) => p.id === Number(this.id())));
}
