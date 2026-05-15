export type CoberturaProducto = 'Auto' | 'Hogar' | 'Vida' | 'Accidentes' | 'Comercio';
export type EstadoProducto = 'Activo' | 'Inactivo' | 'Borrador';

export interface Producto {
    id: string;
    nombre: string;
    descripcion: string;
    cobertura: CoberturaProducto;
    primaBase: number;
    deducible: number;
    sumaAseguradaMax: number;
    estado: EstadoProducto;
    fechaCreacion: string;
    polizasActivas: number;
}
