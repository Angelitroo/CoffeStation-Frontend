import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Data, NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter, map, tap } from 'rxjs';
import { NOMBRE_ROL } from '../datos/data';
import { SesionService } from '../servicios/sesion.service';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-menuizquierda',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, IconComponent],
  templateUrl: './menuizquierda.component.html',
  styleUrl: './menuizquierda.component.scss',
})
export class MenuizquierdaComponent {
  private router = inject(Router);

  sesion = inject(SesionService);
  nombreRol = NOMBRE_ROL;

  // El guard garantiza que dentro del layout siempre hay sesión
  rol = computed(() => this.sesion.rol()!);

  // Pedidos en curso (pendientes, en preparación o listos) que ve este usuario
  enCurso = computed(
    () => this.sesion.pedidosVisibles().filter((p) => ['PENDIENTE', 'EN_PREPARACION', 'LISTO'].includes(p.estado)).length,
  );

  // Menú lateral en móvil
  menuAbierto = false;

  // Título de la vista actual, definido en el "data" de cada ruta
  pagina = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      tap(() => (this.menuAbierto = false)),
      map(() => this.datosRuta()),
    ),
    { initialValue: this.datosRuta() },
  );

  cerrarSesion(): void {
    this.sesion.logout();
    this.router.navigateByUrl('/login');
  }

  private datosRuta(): Data {
    let r = this.router.routerState.snapshot.root;
    while (r.firstChild) r = r.firstChild;
    return r.data;
  }
}
