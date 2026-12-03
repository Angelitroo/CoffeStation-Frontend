import { inject, Signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Data, NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';

// "data" de la ruta activa (title y accion), para la cabecera de los menús.
// Se llama al crear el componente: pagina = datosPagina();
export function datosPagina(): Signal<Data> {
  const router = inject(Router);

  const leer = () => {
    let r = router.routerState.snapshot.root;
    while (r.firstChild) r = r.firstChild;
    return r.data;
  };

  return toSignal(router.events.pipe(filter((e) => e instanceof NavigationEnd), map(leer)), {
    initialValue: leer(),
  });
}
