export interface Cliente {
    id: string;
    nombre: string;
    apellido: string;
    dni: string;
    email: string;
    telefono: string;
    direccion: string;
    localidad: string;
    provincia: string;
    estado: 'Activo' | 'Inactivo' | 'Suspendido';
    fechaAlta: string;
    polizasActivas: number;
}
