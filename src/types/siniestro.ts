export interface Siniestro {
    id: string;
    fecha: string;
    dominio: string;
    asegurado: string;
    estado: 'Pendiente' | 'Revisión' | 'Finalizado';
    montoEstimado: number;
    vehiculo: string;
    prioridad: 'Alta' | 'Media' | 'Baja';
}