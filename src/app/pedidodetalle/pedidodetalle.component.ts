import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { SesionService } from '../servicios/sesion.service';
import { RouterLink } from '@angular/router';
import { EstadobadgeComponent } from '../estadobadge/estadobadge.component';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-pedidodetalle',
  imports: [RouterLink, CurrencyPipe, DatePipe, EstadobadgeComponent, IconComponent],
  templateUrl: './pedidodetalle.component.html',
  styleUrl: './pedidodetalle.component.scss',
})
export class PedidodetalleComponent {
  private sesion = inject(SesionService);
  rol = this.sesion.rol;

  // :id de la ruta (withComponentInputBinding)
  id = input<string>();

  // GET /pedidos/{id}: un CLIENTE solo puede ver los propios
  pedido = computed(() => this.sesion.pedidosVisibles().find((p) => p.id === Number(this.id())));
}
