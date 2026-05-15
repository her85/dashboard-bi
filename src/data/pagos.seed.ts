import type { Pago } from '../types/pago';

export const pagosSeed: Pago[] = [
    { id: 'PAG001', polizaNumero: 'POL-2024-001', clienteNombre: 'García, Martín', concepto: 'Auto — cuota mensual', monto: 8500, cuotaNumero: 3, cuotaTotal: 12, fechaVencimiento: '2026-03-10', fechaPago: '2026-03-09', estado: 'Pagado', metodoPago: 'Transferencia' },
    { id: 'PAG002', polizaNumero: 'POL-2024-002', clienteNombre: 'López, Ana', concepto: 'Hogar — cuota mensual', monto: 4200, cuotaNumero: 2, cuotaTotal: 12, fechaVencimiento: '2026-03-15', fechaPago: '2026-03-14', estado: 'Pagado', metodoPago: 'Débito' },
    { id: 'PAG003', polizaNumero: 'POL-2024-003', clienteNombre: 'Rodríguez, Carlos', concepto: 'Vida — cuota mensual', monto: 6800, cuotaNumero: 4, cuotaTotal: 12, fechaVencimiento: '2026-04-05', estado: 'Pendiente' },
    { id: 'PAG004', polizaNumero: 'POL-2024-004', clienteNombre: 'Fernández, María', concepto: 'Auto — cuota mensual', monto: 9200, cuotaNumero: 1, cuotaTotal: 6, fechaVencimiento: '2026-03-01', estado: 'Vencido' },
    { id: 'PAG005', polizaNumero: 'POL-2024-005', clienteNombre: 'Martínez, Roberto', concepto: 'Comercio — cuota mensual', monto: 15000, cuotaNumero: 2, cuotaTotal: 12, fechaVencimiento: '2026-04-10', estado: 'Pendiente' },
    { id: 'PAG006', polizaNumero: 'POL-2024-006', clienteNombre: 'Sánchez, Laura', concepto: 'Accidentes — cuota mensual', monto: 3100, cuotaNumero: 5, cuotaTotal: 12, fechaVencimiento: '2026-03-20', fechaPago: '2026-03-19', estado: 'Pagado', metodoPago: 'Efectivo' },
    { id: 'PAG007', polizaNumero: 'POL-2024-007', clienteNombre: 'González, Diego', concepto: 'Auto — cuota mensual', monto: 11400, cuotaNumero: 3, cuotaTotal: 12, fechaVencimiento: '2026-02-28', estado: 'Vencido' },
    { id: 'PAG008', polizaNumero: 'POL-2024-008', clienteNombre: 'Torres, Patricia', concepto: 'Hogar — cuota mensual', monto: 5600, cuotaNumero: 1, cuotaTotal: 12, fechaVencimiento: '2026-04-12', estado: 'Pendiente' },
    { id: 'PAG009', polizaNumero: 'POL-2024-009', clienteNombre: 'Ramírez, Javier', concepto: 'Vida — cuota mensual', monto: 7300, cuotaNumero: 6, cuotaTotal: 12, fechaVencimiento: '2026-03-25', fechaPago: '2026-03-24', estado: 'Pagado', metodoPago: 'Tarjeta' },
    { id: 'PAG010', polizaNumero: 'POL-2024-010', clienteNombre: 'Morales, Claudia', concepto: 'Auto — cuota mensual', monto: 8900, cuotaNumero: 2, cuotaTotal: 12, fechaVencimiento: '2026-02-15', estado: 'Vencido' },
    { id: 'PAG011', polizaNumero: 'POL-2024-011', clienteNombre: 'Herrera, Sergio', concepto: 'Comercio — cuota mensual', monto: 18500, cuotaNumero: 1, cuotaTotal: 12, fechaVencimiento: '2026-04-08', estado: 'Pendiente' },
    { id: 'PAG012', polizaNumero: 'POL-2024-012', clienteNombre: 'Díaz, Valeria', concepto: 'Accidentes — cuota mensual', monto: 2800, cuotaNumero: 8, cuotaTotal: 12, fechaVencimiento: '2026-03-30', fechaPago: '2026-03-29', estado: 'Pagado', metodoPago: 'Transferencia' },
    { id: 'PAG013', polizaNumero: 'POL-2024-013', clienteNombre: 'Jiménez, Pablo', concepto: 'Auto — cuota mensual', monto: 10200, cuotaNumero: 4, cuotaTotal: 12, fechaVencimiento: '2026-04-15', estado: 'Pendiente' },
    { id: 'PAG014', polizaNumero: 'POL-2024-001', clienteNombre: 'García, Martín', concepto: 'Auto — cuota mensual', monto: 8500, cuotaNumero: 2, cuotaTotal: 12, fechaVencimiento: '2026-02-10', estado: 'Anulado' },
];
