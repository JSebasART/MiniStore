export type Articulo = {
    id: string;
    nombre: string;
    descripcion?: string;
    precio: number;
    imagen: string;
    creadopor: string;
    detalles: string;
};
    
export type ArticuloPayload = {
    nombre: string;
    descripcion?: string;
    precio: number;
    imagen: string;
  }