export type TipoDocumento = 'Póliza' | 'Siniestro' | 'Peritación' | 'Identidad' | 'Otro';
export type FormatoDocumento = 'PDF' | 'JPG' | 'PNG' | 'DOCX' | 'XLSX';
export type EstadoDocumento = 'Vigente' | 'Vencido' | 'Borrador';

export interface Documento {
    id: string;
    nombre: string;
    tipo: TipoDocumento;
    entidadRef: string;
    clienteNombre: string;
    formato: FormatoDocumento;
    tamanoKb: number;
    fechaCarga: string;
    cargadoPor: string;
    estado: EstadoDocumento;
}
