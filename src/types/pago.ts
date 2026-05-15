export type EstadoPago = 'Pagado' | 'Pendiente' | 'Vencido' | 'Anulado';
export type MetodoPago = 'Transferencia' | 'Efectivo' | 'Débito' | 'Tarjeta';

export interface Pago {
    id: string;
    polizaNumero: string;
    clienteNombre: string;
    concepto: string;
    monto: number;
    cuotaNumero: number;
    cuotaTotal: number;
    fechaVencimiento: string;
    fechaPago?: string;
    estado: EstadoPago;
    metodoPago?: MetodoPago;
}
