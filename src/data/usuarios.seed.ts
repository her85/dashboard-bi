import type { Usuario } from '../types/usuario';

export const usuariosSeed: Usuario[] = [
    { id: '1',  nombre: 'Ricardo',  apellido: 'Méndez',    email: 'rmendez@insurtech.com',    telefono: '11-4001-2222', rol: 'Administrador', estado: 'Activo',    fechaAlta: '2022-01-10', ultimoAcceso: '2026-04-10' },
    { id: '2',  nombre: 'Florencia',apellido: 'Ríos',      email: 'frios@insurtech.com',       telefono: '11-4002-3333', rol: 'Supervisor',    estado: 'Activo',    fechaAlta: '2022-03-15', ultimoAcceso: '2026-04-09' },
    { id: '3',  nombre: 'Tomás',    apellido: 'Herrera',   email: 'therrera@insurtech.com',    telefono: '341-501-1234', rol: 'Agente',        estado: 'Activo',    fechaAlta: '2023-06-01', ultimoAcceso: '2026-04-08', zona: 'Rosario Norte' },
    { id: '4',  nombre: 'Lucía',    apellido: 'Morales',   email: 'lmorales@insurtech.com',    telefono: '351-602-5678', rol: 'Agente',        estado: 'Activo',    fechaAlta: '2023-08-20', ultimoAcceso: '2026-04-07', zona: 'Córdoba Centro' },
    { id: '5',  nombre: 'Esteban',  apellido: 'Castro',    email: 'ecastro@insurtech.com',     telefono: '11-4003-4444', rol: 'Perito',        estado: 'Activo',    fechaAlta: '2022-11-05', ultimoAcceso: '2026-04-10', matricula: 'PER-0041', zona: 'CABA / GBA Sur' },
    { id: '6',  nombre: 'Natalia',  apellido: 'Vega',      email: 'nvega@insurtech.com',       telefono: '261-703-9012', rol: 'Perito',        estado: 'Activo',    fechaAlta: '2023-02-14', ultimoAcceso: '2026-04-06', matricula: 'PER-0057', zona: 'Mendoza' },
    { id: '7',  nombre: 'Sebastián',apellido: 'Ibáñez',    email: 'sibanez@insurtech.com',     telefono: '299-804-3456', rol: 'Perito',        estado: 'Inactivo',  fechaAlta: '2021-07-22', ultimoAcceso: '2025-12-01', matricula: 'PER-0029', zona: 'Neuquén' },
    { id: '8',  nombre: 'Carla',    apellido: 'Suárez',    email: 'csuarez@insurtech.com',     telefono: '381-905-7890', rol: 'Auditor',       estado: 'Activo',    fechaAlta: '2024-01-08', ultimoAcceso: '2026-04-05' },
    { id: '9',  nombre: 'Matías',   apellido: 'Blanco',    email: 'mblanco@insurtech.com',     telefono: '11-4004-5555', rol: 'Agente',        estado: 'Suspendido', fechaAlta: '2022-09-30', ultimoAcceso: '2026-02-14', zona: 'GBA Norte' },
    { id: '10', nombre: 'Verónica', apellido: 'Acosta',    email: 'vacosta@insurtech.com',     telefono: '387-100-2345', rol: 'Perito',        estado: 'Activo',    fechaAlta: '2024-05-20', ultimoAcceso: '2026-04-09', matricula: 'PER-0072', zona: 'Salta / Jujuy' },
];
