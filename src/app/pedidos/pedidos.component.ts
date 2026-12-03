import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { SesionService } from '../servicios/sesion.service';
import { RouterLink } from '@angular/router';
import { EstadobadgeComponent } from '../estadobadge/estadobadge.component';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-pedidos',
  imports: [RouterLink, CurrencyPipe, DatePipe, EstadobadgeComponent, IconComponent],
  templateUrl: './pedidos.component.html',
  styleUrl: './pedidos.component.scss',
})
export class PedidosComponent {
  private sesion = inject(SesionService);
  // GET /pedidos: un cliente solo ve los suyos
  pedidos = this.sesion.pedidosVisibles;
}
