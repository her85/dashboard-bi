export interface Poliza {
    id: string;
    numero: string;
    fecha: string;
    vencimiento: string;
    dominio: string;
    asegurado: string;
    vehiculo: string;
    cobertura: 'Terceros' | 'Todo Riesgo' | 'Robo' | 'Granizo';
    estado: 'Activa' | 'Vencida' | 'Cancelada';
    prima: number;
}
