export type RolUsuario = 'Administrador' | 'Agente' | 'Perito' | 'Supervisor' | 'Auditor';

export interface Usuario {
    id: string;
    nombre: string;
    apellido: string;
    email: string;
    telefono: string;
    rol: RolUsuario;
    estado: 'Activo' | 'Inactivo' | 'Suspendido';
    fechaAlta: string;
    ultimoAcceso: string;
    matricula?: string; // solo para peritos
    zona?: string;      // solo para peritos/agentes
}
