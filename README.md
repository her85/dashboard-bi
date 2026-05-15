# Dashboard BI — Gestión de Seguros

Dashboard de Business Intelligence orientado a la gestión operativa de una compañía de seguros. Permite visualizar y administrar clientes, pólizas, siniestros, peritaciones, reportes, auditoría y más, desde una interfaz moderna con soporte de temas claro/oscuro y paletas de color configurables.

---

## Tecnologías

| Capa | Tecnología |
|---|---|
| Framework UI | [Vue 3](https://vuejs.org/) + `<script setup>` |
| Lenguaje | TypeScript |
| Build tool | [Vite](https://vitejs.dev/) |
| Componentes | [PrimeVue 4](https://primevue.org/) + PrimeFlex + PrimeIcons |
| Estado global | [Pinia](https://pinia.vuejs.org/) |
| Gráficos | [Chart.js 4](https://www.chartjs.org/) |
| Enrutamiento | [Vue Router 5](https://router.vuejs.org/) |
| Estilos | SASS / CSS variables |

---

## Instalación y uso

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev

# Build de producción
npm run build

# Previsualizar el build
npm run preview
```

---

## Estructura del proyecto

```
src/
├── assets/
│   ├── icons/              # Iconos del proyecto
│   └── styles/             # Estilos globales (main.css)
├── components/
│   ├── ChatWidget.vue       # Widget de chat flotante
│   └── GlobalLoader.vue     # Loader global de la aplicación
├── data/                   # Seeds de datos simulados (mock data)
│   ├── auditoria.seed.ts
│   ├── clientes.seed.ts
│   ├── documentos.seed.ts
│   ├── eventos.seed.ts
│   ├── notificaciones.seed.ts
│   ├── pagos.seed.ts
│   ├── polizas.seed.ts
│   ├── productos.seed.ts
│   ├── siniestros.seed.ts
│   └── usuarios.seed.ts
├── layouts/
│   └── MainLayout.vue       # Layout principal con sidebar y navbar
├── router/
│   └── index.ts             # Definición de rutas
├── stores/
│   ├── config.ts            # Configuración de tema, paleta y superficie
│   └── loading.ts           # Estado del loader global
├── types/                   # Interfaces TypeScript de cada entidad
└── views/                   # Vistas de cada módulo
```

---

## Módulos disponibles

| Módulo | Ruta | Descripción |
|---|---|---|
| Dashboard | `/dashboard` | Resumen ejecutivo con KPIs y gráficos |
| Clientes | `/client` | Gestión de asegurados |
| Pólizas | `/polizas` | Administración de pólizas vigentes |
| Siniestros | `/siniestros` | Seguimiento de siniestros |
| Peritaciones | `/peritaciones` | Asignación y control de peritaciones |
| Reportes | `/reportes` | Análisis y reportes estadísticos |
| Calendario | `/calendario` | Eventos y vencimientos |
| Usuarios | `/usuarios` | Gestión de usuarios del sistema |
| Auditoría | `/auditoria` | Registro de actividad del sistema |

---

## Personalización de tema

El store `config.ts` permite cambiar en tiempo real:

- **Preset de tema**: Aura, Lara o Nora (PrimeVue)
- **Paleta de color primario**: Indigo, Emerald, Violet, Rose, Amber, Sky
- **Paleta de superficie**: Light (Zinc), Medium (Slate), Dark (Stone)
- **Modo**: Claro / Oscuro

---

## Requisitos

- Node.js ≥ 18
- npm ≥ 9

