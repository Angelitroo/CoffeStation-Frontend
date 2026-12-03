export interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number; // PVP con IVA incluido
  disponible: boolean;
  activo: boolean;
  categoria: string;
  alergenos: string[];
  imagen?: string; // URL de la fotografía del producto
}
