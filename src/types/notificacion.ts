export type TipoNotificacion = 'Alerta' | 'Info' | 'Advertencia' | 'Urgente';
export type OrigenNotificacion = 'Sistema' | 'Usuario';

export interface Notificacion {
    id: string;
    titulo: string;
    mensaje: string;
    tipo: TipoNotificacion;
    origen: OrigenNotificacion;
    destinatario: string;
    fecha: string;
    leida: boolean;
    accion?: string;
}
