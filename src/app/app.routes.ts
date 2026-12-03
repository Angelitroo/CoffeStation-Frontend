import { Routes } from '@angular/router';
import { MenuizquierdaComponent } from './menuizquierda/menuizquierda.component';
import { rolGuard } from './servicios/rol.guard';

// data.title  → título de la cabecera (data.tituloCliente, si existe, para el rol CLIENTE)
// data.accion → botón principal de la cabecera; solo se muestra a los roles
//               que el backend autoriza para esa operación (@PreAuthorize)
// data.roles  → roles que pueden entrar en la vista (rolGuard); sin roles = cualquier usuario con sesión
export const routes: Routes = [
  // Pantallas públicas (sin layout)
  {
    path: '',
    pathMatch: 'full',
    title: 'Carta · CoffeStation',
    loadComponent: () =>
      import('./cartadigital/cartadigital.component').then((m) => m.CartadigitalComponent),
  },
  {
    path: 'login',
    title: 'Iniciar sesión · CoffeStation',
    loadComponent: () => import('./login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'registro',
    title: 'Crear cuenta · CoffeStation',
    loadComponent: () => import('./registro/registro.component').then((m) => m.RegistroComponent),
  },

  // Aplicación interna (sidebar + cabecera)
  {
    path: '',
    component: MenuizquierdaComponent,
    canActivateChild: [rolGuard],
    children: [
      {
        path: 'dashboard',
        title: 'Hoy · CoffeStation',
        data: { title: 'Hoy', roles: ['ADMIN'] }, // GET /informes/ventas-dia
        loadComponent: () => import('./dashboard/dashboard.component').then((m) => m.DashboardComponent),
      },
      {
        path: 'pedidos',
        title: 'Pedidos · CoffeStation',
        data: {
          title: 'Pedidos',
          accion: { texto: 'Nuevo pedido', ruta: '/nuevo-pedido', roles: ['BARISTA', 'CLIENTE'] },
        },
        loadComponent: () =>
          import('./pedidos/pedidos.component').then((m) => m.PedidosComponent),
      },
      {
        path: 'pedidos/:id',
        title: 'Detalle del pedido · CoffeStation',
        data: { title: 'Detalle del pedido' }, // GET /pedidos/{id} (CLIENTE solo los propios)
        loadComponent: () =>
          import('./pedidodetalle/pedidodetalle.component').then((m) => m.PedidodetalleComponent),
      },
      {
        path: 'nuevo-pedido',
        title: 'Nuevo pedido · CoffeStation',
        data: { title: 'Nuevo pedido', roles: ['BARISTA', 'CLIENTE'] }, // POST /pedidos
        loadComponent: () => import('./nuevopedido/nuevopedido.component').then((m) => m.NuevopedidoComponent),
      },
      {
        path: 'productos',
        title: 'Productos · CoffeStation',
        data: {
          title: 'Productos',
          tituloCliente: 'Carta',
          accion: { texto: 'Nuevo producto', ruta: '/productos/nuevo', roles: ['ADMIN'] },
        },
        loadComponent: () =>
          import('./productos/productos.component').then((m) => m.ProductosComponent),
      },
      {
        path: 'productos/nuevo',
        title: 'Nuevo producto · CoffeStation',
        data: { title: 'Nuevo producto', roles: ['ADMIN'] }, // POST /productos
        loadComponent: () =>
          import('./productoform/productoform.component').then((m) => m.ProductoformComponent),
      },
      {
        path: 'productos/:id/editar',
        title: 'Editar producto · CoffeStation',
        data: { title: 'Editar producto', roles: ['ADMIN'] }, // PUT /productos/{id}
        loadComponent: () =>
          import('./productoform/productoform.component').then((m) => m.ProductoformComponent),
      },
      {
        path: 'categorias',
        title: 'Categorías · CoffeStation',
        data: { title: 'Categorías' },
        loadComponent: () => import('./categorias/categorias.component').then((m) => m.CategoriasComponent),
      },
      {
        path: 'cupones',
        title: 'Cupones · CoffeStation',
        data: { title: 'Cupones', roles: ['ADMIN'] }, // POST /cupones
        loadComponent: () => import('./cupones/cupones.component').then((m) => m.CuponesComponent),
      },
      {
        path: 'informes',
        title: 'Informes · CoffeStation',
        data: { title: 'Informes', roles: ['ADMIN'] }, // GET /informes/*
        loadComponent: () => import('./informes/informes.component').then((m) => m.InformesComponent),
      },
    ],
  },

  { path: '**', redirectTo: '' },
];
