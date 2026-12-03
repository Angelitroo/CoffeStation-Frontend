import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { SesionService } from '../servicios/sesion.service';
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
  private sesion = inject(SesionService);
  rol = this.sesion.rol;
  productos = PRODUCTOS;
  ticket = PEDIDO_EJEMPLO;
}
