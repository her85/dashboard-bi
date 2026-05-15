export type ResultadoAuditoria = 'Exitoso' | 'Error' | 'Advertencia';

export interface LogAuditoria {
    id: string;
    usuario: string;
    accion: string;
    entidad: string;
    entidadId: string;
    descripcion: string;
    fecha: string;
    ip: string;
    resultado: ResultadoAuditoria;
}
