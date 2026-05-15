import type { Documento } from '../types/documento';

export const documentosSeed: Documento[] = [
    { id: 'DOC001', nombre: 'Póliza_POL-2024-001.pdf', tipo: 'Póliza', entidadRef: 'POL-2024-001', clienteNombre: 'García, Martín', formato: 'PDF', tamanoKb: 245, fechaCarga: '2024-01-10', cargadoPor: 'Ana Gómez', estado: 'Vigente' },
    { id: 'DOC002', nombre: 'DNI_Garcia_Frente.jpg', tipo: 'Identidad', entidadRef: 'CLI-001', clienteNombre: 'García, Martín', formato: 'JPG', tamanoKb: 89, fechaCarga: '2024-01-10', cargadoPor: 'Ana Gómez', estado: 'Vigente' },
    { id: 'DOC003', nombre: 'Acta_SIN-2024-003.pdf', tipo: 'Siniestro', entidadRef: 'SIN-2024-003', clienteNombre: 'Rodríguez, Carlos', formato: 'PDF', tamanoKb: 512, fechaCarga: '2024-03-15', cargadoPor: 'Carlos Perito', estado: 'Vigente' },
    { id: 'DOC004', nombre: 'Fotos_Accidente_001.jpg', tipo: 'Siniestro', entidadRef: 'SIN-2024-003', clienteNombre: 'Rodríguez, Carlos', formato: 'JPG', tamanoKb: 2048, fechaCarga: '2024-03-15', cargadoPor: 'Carlos Perito', estado: 'Vigente' },
    { id: 'DOC005', nombre: 'Informe_Peritacion_PER-001.pdf', tipo: 'Peritación', entidadRef: 'PER-2024-001', clienteNombre: 'López, Ana', formato: 'PDF', tamanoKb: 780, fechaCarga: '2024-04-02', cargadoPor: 'Luis Martínez', estado: 'Vigente' },
    { id: 'DOC006', nombre: 'Poliza_Vencida_POL-2023-010.pdf', tipo: 'Póliza', entidadRef: 'POL-2023-010', clienteNombre: 'Torres, Patricia', formato: 'PDF', tamanoKb: 198, fechaCarga: '2023-06-01', cargadoPor: 'Sistema', estado: 'Vencido' },
    { id: 'DOC007', nombre: 'Presupuesto_SIN-2024-007.xlsx', tipo: 'Siniestro', entidadRef: 'SIN-2024-007', clienteNombre: 'González, Diego', formato: 'XLSX', tamanoKb: 45, fechaCarga: '2024-05-20', cargadoPor: 'Ana Gómez', estado: 'Vigente' },
    { id: 'DOC008', nombre: 'Contrato_Borrador_POL-2024-015.docx', tipo: 'Póliza', entidadRef: 'POL-2024-015', clienteNombre: 'Herrera, Sergio', formato: 'DOCX', tamanoKb: 124, fechaCarga: '2026-03-01', cargadoPor: 'Ana Gómez', estado: 'Borrador' },
    { id: 'DOC009', nombre: 'DNI_Lopez_Dorso.jpg', tipo: 'Identidad', entidadRef: 'CLI-002', clienteNombre: 'López, Ana', formato: 'JPG', tamanoKb: 91, fechaCarga: '2024-02-15', cargadoPor: 'Sistema', estado: 'Vigente' },
    { id: 'DOC010', nombre: 'Solicitud_Endoso_POL-2024-002.pdf', tipo: 'Póliza', entidadRef: 'POL-2024-002', clienteNombre: 'López, Ana', formato: 'PDF', tamanoKb: 166, fechaCarga: '2025-08-10', cargadoPor: 'María Ríos', estado: 'Vigente' },
    { id: 'DOC011', nombre: 'Foto_Hogar_Frente.png', tipo: 'Peritación', entidadRef: 'PER-2024-005', clienteNombre: 'Martínez, Roberto', formato: 'PNG', tamanoKb: 3200, fechaCarga: '2024-07-22', cargadoPor: 'Luis Martínez', estado: 'Vigente' },
    { id: 'DOC012', nombre: 'Declaracion_Jurada_SIN-2024-012.pdf', tipo: 'Siniestro', entidadRef: 'SIN-2024-012', clienteNombre: 'Díaz, Valeria', formato: 'PDF', tamanoKb: 310, fechaCarga: '2024-11-05', cargadoPor: 'Carlos Perito', estado: 'Vigente' },
];
