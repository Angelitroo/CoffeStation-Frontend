import { Routes } from '@angular/router';
import { PEDIDOS, PEDIDOS_CLIENTE } from './datos/data';
import { MenuadminComponent } from './menus/menuadmin.component';
import { MenubaristaComponent } from './menus/menubarista.component';
import { MenuclienteComponent } from './menus/menucliente.component';

// Cada rol tiene su propia rama de rutas y su propio menú. El login redirige a la rama
// del usuario, y lo que cambia entre roles se indica aquí, en el "data" de cada ruta.
// Los componentes lo reciben como input() (withComponentInputBinding), así que no
// preguntan por el rol.
//
// data.title   → título de la cabecera
// data.accion  → botón principal de la cabecera (solo en las ramas cuyo rol puede hacerlo)
// data.pedidos → pedidos que ve el usuario (un CLIENTE solo los suyos)
// data.editar, data.gestionar, data.cambiarEstado, data.cliente, data.eliminar → qué muestra la vista

const pedidos = () => import('./pedidos/pedidos.component').then((m) => m.PedidosComponent);
const pedidoDetalle = () => import('./pedidodetalle/pedidodetalle.component').then((m) => m.PedidodetalleComponent);
const nuevoPedido = () => import('./nuevopedido/nuevopedido.component').then((m) => m.NuevopedidoComponent);
const productos = () => import('./productos/productos.component').then((m) => m.ProductosComponent);
const productoForm = () => import('./productoform/productoform.component').then((m) => m.ProductoformComponent);
const categorias = () => import('./categorias/categorias.component').then((m) => m.CategoriasComponent);

export const routes: Routes = [
  // Pantallas públicas (sin menú)
  {
    path: '',
    pathMatch: 'full',
    title: 'Carta · CoffeStation',
    loadComponent: () => import('./cartadigital/cartadigital.component').then((m) => m.CartadigitalComponent),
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

  // ---------- ADMIN ----------
  {
    path: 'admin',
    component: MenuadminComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      {
        path: 'dashboard',
        title: 'Hoy · CoffeStation',
        data: { title: 'Hoy' }, // GET /informes/ventas-dia
        loadComponent: () => import('./dashboard/dashboard.component').then((m) => m.DashboardComponent),
      },
      {
        path: 'pedidos',
        title: 'Pedidos · CoffeStation',
        data: { title: 'Pedidos', pedidos: PEDIDOS, eliminar: true },
        loadComponent: pedidos,
      },
      {
        path: 'pedidos/:id',
        title: 'Detalle del pedido · CoffeStation',
        data: { title: 'Detalle del pedido', pedidos: PEDIDOS, cambiarEstado: true },
        loadComponent: pedidoDetalle,
      },
      {
        path: 'productos',
        title: 'Productos · CoffeStation',
        data: { title: 'Productos', editar: true, accion: { texto: 'Nuevo producto', ruta: '/admin/productos/nuevo' } },
        loadComponent: productos,
      },
      {
        path: 'productos/nuevo',
        title: 'Nuevo producto · CoffeStation',
        data: { title: 'Nuevo producto' }, // POST /productos
        loadComponent: productoForm,
      },
      {
        path: 'productos/:id/editar',
        title: 'Editar producto · CoffeStation',
        data: { title: 'Editar producto' }, // PUT /productos/{id}
        loadComponent: productoForm,
      },
      {
        path: 'categorias',
        title: 'Categorías · CoffeStation',
        data: { title: 'Categorías', gestionar: true },
        loadComponent: categorias,
      },
      {
        path: 'cupones',
        title: 'Cupones · CoffeStation',
        data: { title: 'Cupones' }, // POST /cupones
        loadComponent: () => import('./cupones/cupones.component').then((m) => m.CuponesComponent),
      },
      {
        path: 'informes',
        title: 'Informes · CoffeStation',
        data: { title: 'Informes' }, // GET /informes/*
        loadComponent: () => import('./informes/informes.component').then((m) => m.InformesComponent),
      },
    ],
  },

  // ---------- BARISTA ----------
  {
    path: 'barista',
    component: MenubaristaComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'pedidos' },
      {
        path: 'pedidos',
        title: 'Pedidos · CoffeStation',
        data: { title: 'Pedidos', pedidos: PEDIDOS, accion: { texto: 'Nuevo pedido', ruta: '/barista/nuevo-pedido' } },
        loadComponent: pedidos,
      },
      {
        path: 'pedidos/:id',
        title: 'Detalle del pedido · CoffeStation',
        data: { title: 'Detalle del pedido', pedidos: PEDIDOS, cambiarEstado: true },
        loadComponent: pedidoDetalle,
      },
      {
        path: 'nuevo-pedido',
        title: 'Nuevo pedido · CoffeStation',
        data: { title: 'Nuevo pedido' }, // POST /pedidos
        loadComponent: nuevoPedido,
      },
      {
        path: 'productos',
        title: 'Productos · CoffeStation',
        data: { title: 'Productos' },
        loadComponent: productos,
      },
      {
        path: 'categorias',
        title: 'Categorías · CoffeStation',
        data: { title: 'Categorías', gestionar: true },
        loadComponent: categorias,
      },
    ],
  },

  // ---------- CLIENTE ----------
  {
    path: 'cliente',
    component: MenuclienteComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'pedidos' },
      {
        path: 'pedidos',
        title: 'Mis pedidos · CoffeStation',
        data: { title: 'Mis pedidos', pedidos: PEDIDOS_CLIENTE, accion: { texto: 'Nuevo pedido', ruta: '/cliente/nuevo-pedido' } },
        loadComponent: pedidos,
      },
      {
        path: 'pedidos/:id',
        title: 'Detalle del pedido · CoffeStation',
        data: { title: 'Detalle del pedido', pedidos: PEDIDOS_CLIENTE },
        loadComponent: pedidoDetalle,
      },
      {
        path: 'nuevo-pedido',
        title: 'Nuevo pedido · CoffeStation',
        data: { title: 'Nuevo pedido', cliente: true }, // POST /pedidos
        loadComponent: nuevoPedido,
      },
      {
        path: 'carta',
        title: 'Carta · CoffeStation',
        data: { title: 'Carta' },
        loadComponent: () => import('./carta/carta.component').then((m) => m.CartaComponent),
      },
      {
        path: 'categorias',
        title: 'Categorías · CoffeStation',
        data: { title: 'Categorías' },
        loadComponent: categorias,
      },
    ],
  },

  { path: '**', redirectTo: '' },
];
