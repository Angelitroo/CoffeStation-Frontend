import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Rol } from '../models/Rol';
import { SesionService } from './sesion.service';

// Protege las rutas internas:
//  - sin sesión → al login
//  - con sesión pero sin permiso (data.roles) → a la pantalla de inicio de su rol
export const rolGuard: CanActivateFn = (route) => {
  const sesion = inject(SesionService);
  const router = inject(Router);

  if (!sesion.usuario()) return router.parseUrl('/login');

  const roles = route.data['roles'] as Rol[] | undefined;
  if (roles && !sesion.tieneRol(...roles)) return router.parseUrl(sesion.inicio());

  return true;
};
