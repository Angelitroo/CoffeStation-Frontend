import { Rol } from './Rol';

export interface Usuario {
  id: number;
  nombre: string; // nombre de usuario con el que se inicia sesión
  password: string;
  nombreCompleto: string;
  dni?: string; // solo clientes socios
  rol: Rol;
}
