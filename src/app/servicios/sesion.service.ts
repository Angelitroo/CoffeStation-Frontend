import { computed, Injectable, signal } from '@angular/core';
import { PEDIDOS, PEDIDOS_DE_CLIENTE, USUARIOS } from '../datos/data';
import { Pedido } from '../models/Pedido';
import { Rol } from '../models/Rol';
import { Usuario } from '../models/Usuario';

const CLAVE = 'coffestation.usuario';

// Sesión simulada con los usuarios de data.ts.
// Se guarda en sessionStorage para no perderla al recargar la página.
@Injectable({ providedIn: 'root' })
export class SesionService {
  private actual = signal<Usuario | null>(this.leerGuardado());

  usuario = this.actual.asReadonly();
  rol = computed<Rol | null>(() => this.actual()?.rol ?? null);

  // Iniciales para el avatar de la cabecera
  iniciales = computed(() =>
    (this.actual()?.nombreCompleto ?? '')
      .split(' ')
      .map((p) => p[0])
      .slice(0, 2)
      .join('')
      .toUpperCase(),
  );

  // Pantalla de inicio de cada rol: el panel "Hoy" solo es para ADMIN
  inicio = computed(() => (this.rol() === 'ADMIN' ? '/dashboard' : '/pedidos'));

  // GET /pedidos: ADMIN y BARISTA ven todos, un CLIENTE solo los suyos
  pedidosVisibles = computed<Pedido[]>(() => {
    const u = this.actual();
    if (!u) return [];
    if (u.rol !== 'CLIENTE') return PEDIDOS;
    const propios = PEDIDOS_DE_CLIENTE[u.nombre] ?? [];
    return PEDIDOS.filter((p) => propios.includes(p.id));
  });

  login(nombre: string, password: string): boolean {
    const u = USUARIOS.find((x) => x.nombre === nombre.trim() && x.password === password);
    if (!u) return false;
    this.actual.set(u);
    sessionStorage.setItem(CLAVE, u.nombre);
    return true;
  }

  logout(): void {
    this.actual.set(null);
    sessionStorage.removeItem(CLAVE);
  }

  tieneRol(...roles: Rol[]): boolean {
    const r = this.rol();
    return r !== null && roles.includes(r);
  }

  private leerGuardado(): Usuario | null {
    const nombre = sessionStorage.getItem(CLAVE);
    return USUARIOS.find((u) => u.nombre === nombre) ?? null;
  }
}
