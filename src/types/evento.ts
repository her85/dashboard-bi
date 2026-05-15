export type TipoEvento = 'Peritación' | 'Vencimiento' | 'Reunión' | 'Tarea' | 'Pago';
export type EstadoEvento = 'Pendiente' | 'Confirmado' | 'Cancelado' | 'Completado';
export type PrioridadEvento = 'Alta' | 'Media' | 'Baja';

export interface Evento {
    id: string;
    titulo: string;
    descripcion: string;
    tipo: TipoEvento;
    fecha: string;
    horaInicio?: string;
    horaFin?: string;
    participantes: string[];
    estado: EstadoEvento;
    prioridad: PrioridadEvento;
}
