<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { useToast } from 'primevue/usetoast';

interface Peritacion {
    id: string;
    fecha: string;
    siniestroId: string;
    dominio: string;
    perito: string;
    estado: 'Asignada' | 'En proceso' | 'Completada' | 'Cancelada';
    resultado: string;
    monto: number;
}

const toast = useToast();

const peritaciones = ref<Peritacion[]>([
    { id: 'P001', fecha: '2026-04-08', siniestroId: '1',  dominio: 'AF-123-ZZ', perito: 'Ing. Falcón, Roberto',   estado: 'En proceso',  resultado: 'Daño estructural parcial',  monto: 450000 },
    { id: 'P002', fecha: '2026-04-07', siniestroId: '2',  dominio: 'BE-444-CC', perito: 'Ing. Ramos, Susana',     estado: 'Completada',  resultado: 'Chapa y pintura',           monto: 120000 },
    { id: 'P003', fecha: '2026-04-06', siniestroId: '3',  dominio: 'GH-789-AB', perito: 'Ing. Costa, Marcelo',   estado: 'Completada',  resultado: 'Pérdida total',             monto: 85000  },
    { id: 'P004', fecha: '2026-04-05', siniestroId: '4',  dominio: 'KL-321-MN', perito: 'Ing. Falcón, Roberto',  estado: 'Asignada',    resultado: 'Pendiente evaluación',      monto: 320000 },
    { id: 'P005', fecha: '2026-04-04', siniestroId: '5',  dominio: 'OP-654-QR', perito: 'Ing. Muñoz, Adriana',   estado: 'En proceso',  resultado: 'Evaluando motor',           monto: 210000 },
    { id: 'P006', fecha: '2026-04-03', siniestroId: '7',  dominio: 'WX-111-YZ', perito: 'Ing. Ramos, Susana',    estado: 'Asignada',    resultado: 'Sin informe aún',           monto: 560000 },
    { id: 'P007', fecha: '2026-04-01', siniestroId: '9',  dominio: 'EF-333-GH', perito: 'Ing. Costa, Marcelo',   estado: 'Cancelada',   resultado: 'Peritación no procedente',  monto: 230000 },
    { id: 'P008', fecha: '2026-03-30', siniestroId: '11', dominio: 'MN-555-OP', perito: 'Ing. Muñoz, Adriana',   estado: 'Completada',  resultado: 'Daños menores',             monto: 390000 },
]);

const estadoSeverity: Record<string, string> = {
    'Asignada':   'info',
    'En proceso': 'warning',
    'Completada': 'success',
    'Cancelada':  'danger',
};

const estadoOptions = [
    { label: 'Asignada',   value: 'Asignada'   },
    { label: 'En proceso', value: 'En proceso' },
    { label: 'Completada', value: 'Completada' },
    { label: 'Cancelada',  value: 'Cancelada'  },
];

const peritoOptions = computed(() => {
    const unique = [...new Set(peritaciones.value.map(p => p.perito))];
    return unique.map(p => ({ label: p, value: p }));
});

// Filtros
const filtroTexto    = ref('');
const filtroDominio  = ref('');
const filtroEstado   = ref<string | null>(null);
const filtroPerito   = ref<string | null>(null);
const filtroFechaDesde = ref<Date | null>(null);
const filtroFechaHasta = ref<Date | null>(null);

// Tabs
const activeTab = ref(0);
watch(activeTab, () => { filtroEstado.value = null; });

// Selección múltiple
const selectedItems = ref<Peritacion[]>([]);
const showExport    = ref(false);
const showCambioEstado = ref(false);
const showNueva     = ref(false);

function parseDate(str: string): Date {
    const [y, m, d] = str.split('-').map(Number);
    return new Date(y, m - 1, d);
}

const peritacionesFiltradas = computed(() => {
    let list = peritaciones.value;

    if (activeTab.value === 1) list = list.filter(p => p.estado === 'Asignada');
    else if (activeTab.value === 2) list = list.filter(p => p.estado === 'En proceso');
    else if (activeTab.value === 3) list = list.filter(p => p.estado === 'Completada');
    else if (activeTab.value === 4) list = list.filter(p => p.estado === 'Cancelada');

    if (filtroTexto.value) {
        const q = filtroTexto.value.toLowerCase();
        list = list.filter(p =>
            p.id.toLowerCase().includes(q) ||
            p.dominio.toLowerCase().includes(q) ||
            p.perito.toLowerCase().includes(q) ||
            p.resultado.toLowerCase().includes(q) ||
            p.siniestroId.toLowerCase().includes(q)
        );
    }
    if (filtroDominio.value) {
        list = list.filter(p => p.dominio.toLowerCase().includes(filtroDominio.value.toLowerCase()));
    }
    if (filtroEstado.value) {
        list = list.filter(p => p.estado === filtroEstado.value);
    }
    if (filtroPerito.value) {
        list = list.filter(p => p.perito === filtroPerito.value);
    }
    if (filtroFechaDesde.value) {
        list = list.filter(p => parseDate(p.fecha) >= filtroFechaDesde.value!);
    }
    if (filtroFechaHasta.value) {
        list = list.filter(p => parseDate(p.fecha) <= filtroFechaHasta.value!);
    }

    return list;
});

function limpiarFiltros() {
    filtroTexto.value    = '';
    filtroDominio.value  = '';
    filtroEstado.value   = null;
    filtroPerito.value   = null;
    filtroFechaDesde.value = null;
    filtroFechaHasta.value = null;
}

function formatARS(value: number) {
    return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' }).format(value);
}

function proximamente() {
    toast.add({ severity: 'info', summary: 'Próximamente', detail: 'Esta funcionalidad estará disponible próximamente.', life: 3000 });
}

</script>

<template>
    <div class="flex flex-column gap-4">

        <!-- KPIs -->
        <div class="grid flex-shrink-0">
            <div class="col-6 lg:col-3">
                <Card class="border-left-4 border-blue-500 shadow-2 h-full">
                    <template #content>
                        <div class="flex justify-content-between align-items-center">
                            <div>
                                <span class="text-500 font-medium block mb-1">Total</span>
                                <div class="text-900 font-bold text-3xl">{{ peritaciones.length }}</div>
                            </div>
                            <i class="pi pi-file-edit text-blue-500 text-3xl"></i>
                        </div>
                    </template>
                </Card>
            </div>
            <div class="col-6 lg:col-3">
                <Card class="border-left-4 border-yellow-500 shadow-2 h-full">
                    <template #content>
                        <div class="flex justify-content-between align-items-center">
                            <div>
                                <span class="text-500 font-medium block mb-1">En Proceso</span>
                                <div class="text-900 font-bold text-3xl">{{ peritaciones.filter(p => p.estado === 'En proceso').length }}</div>
                            </div>
                            <i class="pi pi-sync text-yellow-500 text-3xl"></i>
                        </div>
                    </template>
                </Card>
            </div>
            <div class="col-6 lg:col-3">
                <Card class="border-left-4 border-green-500 shadow-2 h-full">
                    <template #content>
                        <div class="flex justify-content-between align-items-center">
                            <div>
                                <span class="text-500 font-medium block mb-1">Completadas</span>
                                <div class="text-900 font-bold text-3xl">{{ peritaciones.filter(p => p.estado === 'Completada').length }}</div>
                            </div>
                            <i class="pi pi-check-circle text-green-500 text-3xl"></i>
                        </div>
                    </template>
                </Card>
            </div>
            <div class="col-6 lg:col-3">
                <Card class="border-left-4 border-red-500 shadow-2 h-full">
                    <template #content>
                        <div class="flex justify-content-between align-items-center">
                            <div>
                                <span class="text-500 font-medium block mb-1">Canceladas</span>
                                <div class="text-900 font-bold text-3xl">{{ peritaciones.filter(p => p.estado === 'Cancelada').length }}</div>
                            </div>
                            <i class="pi pi-times-circle text-red-500 text-3xl"></i>
                        </div>
                    </template>
                </Card>
            </div>
        </div>

        <!-- Tabs -->
        <Tabs v-model:value="activeTab" class="surface-card border-round shadow-1">
            <TabList>
                <Tab :value="0"><i class="pi pi-list mr-2"></i>Todos</Tab>
                <Tab :value="1"><i class="pi pi-info-circle mr-2"></i>Asignada</Tab>
                <Tab :value="2"><i class="pi pi-sync mr-2"></i>En proceso</Tab>
                <Tab :value="3"><i class="pi pi-check-circle mr-2"></i>Completada</Tab>
                <Tab :value="4"><i class="pi pi-times-circle mr-2"></i>Cancelada</Tab>
            </TabList>
        </Tabs>

        <!-- Tabla -->
        <div class="border-round shadow-2 surface-card overflow-hidden">

            <!-- Toolbar principal -->
            <Toolbar class="border-none border-bottom-1 surface-border border-round-top">
                <template #start>
                    <span class="font-bold text-lg">Peritaciones</span>
                </template>
                <template #end>
                    <div class="flex gap-2">
                        <Button label="Nueva Peritación" icon="pi pi-plus" size="small" @click="showNueva = true" />
                        <Button label="Cambiar Estado" icon="pi pi-sync" severity="warning" size="small"
                            :disabled="selectedItems.length === 0" @click="showCambioEstado = true" />
                        <Button label="Exportar" icon="pi pi-file-export" severity="success" size="small"
                            :disabled="selectedItems.length === 0" @click="showExport = true" />
                    </div>
                </template>
            </Toolbar>

            <!-- Indicador de selección múltiple -->
            <transition name="fade">
                <div v-if="selectedItems.length > 0"
                    class="flex align-items-center justify-content-between px-3 py-2 bg-primary-100 border-bottom-1 surface-border">
                    <span class="font-semibold text-primary">
                        <i class="pi pi-check-square mr-2"></i>{{ selectedItems.length }} seleccionados
                    </span>
                    <Button icon="pi pi-times" text rounded size="small" severity="secondary"
                        v-tooltip="'Limpiar selección'" @click="selectedItems = []" />
                </div>
            </transition>

            <!-- Filtros -->
            <div class="flex flex-wrap gap-2 px-3 py-3 border-bottom-1 surface-border align-items-end">
                <IconField>
                    <InputIcon class="pi pi-search" />
                    <InputText v-model="filtroTexto" placeholder="Buscar ID, dominio, resultado..." size="small" />
                </IconField>
                <IconField>
                    <InputIcon class="pi pi-car" />
                    <InputText v-model="filtroDominio" placeholder="Dominio" size="small" style="width: 10rem" />
                </IconField>
                <Select v-model="filtroEstado" :options="estadoOptions" optionLabel="label" optionValue="value"
                    placeholder="Estado" size="small" showClear style="width: 11rem" />
                <Select v-model="filtroPerito" :options="peritoOptions" optionLabel="label" optionValue="value"
                    placeholder="Perito" size="small" showClear style="width: 14rem" />
                <DatePicker v-model="filtroFechaDesde" placeholder="Desde" dateFormat="dd/mm/yy" size="small"
                    showIcon style="width: 11rem" />
                <DatePicker v-model="filtroFechaHasta" placeholder="Hasta" dateFormat="dd/mm/yy" size="small"
                    showIcon style="width: 11rem" />
                <Button icon="pi pi-filter-slash" text rounded size="small" severity="secondary"
                    v-tooltip="'Limpiar filtros'" @click="limpiarFiltros" />
            </div>

            <DataTable
                v-model:selection="selectedItems"
                :value="peritacionesFiltradas"
                dataKey="id"
                class="w-full"
                paginator
                :rows="5"
                :rowsPerPageOptions="[5, 15, 25]"
                paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown"
            >
                <Column selectionMode="multiple" headerStyle="width: 3rem"></Column>
                <Column field="id" header="ID" style="width: 5rem" class="font-bold"></Column>
                <Column field="fecha" header="Fecha" sortable style="width: 7rem"></Column>
                <Column field="dominio" header="Dominio" sortable class="font-bold"></Column>
                <Column field="perito" header="Perito asignado" sortable></Column>
                <Column field="resultado" header="Resultado"></Column>
                <Column field="monto" header="Monto" sortable>
                    <template #body="{ data }">
                        {{ formatARS(data.monto) }}
                    </template>
                </Column>
                <Column field="estado" header="Estado" sortable>
                    <template #body="{ data }">
                        <Tag :value="data.estado" :severity="estadoSeverity[data.estado]" />
                    </template>
                </Column>
                <Column header="Acciones" style="width: 8rem">
                    <template #body>
                        <div class="flex gap-1">
                            <Button icon="pi pi-eye" text rounded size="small" severity="info" v-tooltip="'Ver detalle'" @click="proximamente" />
                            <Button icon="pi pi-pencil" text rounded size="small" severity="warning" v-tooltip="'Editar'" @click="proximamente" />
                            <Button icon="pi pi-trash" text rounded size="small" severity="danger" v-tooltip="'Eliminar'" @click="proximamente" />
                        </div>
                    </template>
                </Column>
            </DataTable>
        </div>
    </div>

    <!-- Dialog: Exportar -->
    <Dialog v-model:visible="showExport" header="Generar Reporte" modal class="w-11 md:w-30rem">
        <div class="flex flex-column gap-3">
            <p>¿En qué formato deseas exportar los <b>{{ selectedItems.length }}</b> registros seleccionados?</p>
            <div class="flex justify-content-between">
            <Button label="PDF" icon="pi pi-file-pdf" severity="danger" class="flex-grow-1 mr-2" @click="proximamente" />
            <Button label="Excel" icon="pi pi-file-excel" severity="success" class="flex-grow-1" @click="proximamente" />
            </div>
        </div>
    </Dialog>

    <!-- Dialog: Cambiar Estado -->
    <Dialog v-model:visible="showCambioEstado" header="Cambiar Estado" modal class="w-11 md:w-30rem">
        <div class="flex flex-column gap-3">
            <p>Selecciona el nuevo estado para los <b>{{ selectedItems.length }}</b> registros seleccionados:</p>
            <div class="flex flex-column gap-2">
                <Button v-for="opt in estadoOptions" :key="opt.value" :label="opt.label"
                    :severity="estadoSeverity[opt.value] as any" outlined class="w-full"
                    @click="proximamente(); showCambioEstado = false" />
            </div>
        </div>
    </Dialog>

    <!-- Dialog: Nueva Peritación -->
    <Dialog v-model:visible="showNueva" header="Nueva Peritación" modal class="w-11 md:w-40rem">
        <div class="flex flex-column gap-3">
            <div class="grid">
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Dominio</label>
                    <InputText class="w-full" placeholder="Ej: AF-123-ZZ" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Siniestro ID</label>
                    <InputText class="w-full" placeholder="ID del siniestro" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Perito</label>
                    <InputText class="w-full" placeholder="Nombre del perito" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Fecha</label>
                    <DatePicker class="w-full" dateFormat="dd/mm/yy" showIcon />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Estado</label>
                    <Select :options="estadoOptions" optionLabel="label" optionValue="value" class="w-full" placeholder="Seleccionar" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Monto estimado</label>
                    <InputText class="w-full" placeholder="0.00" />
                </div>
                <div class="col-12">
                    <label class="block mb-1 font-medium">Resultado / Observaciones</label>
                    <InputText class="w-full" placeholder="Descripción del resultado" />
                </div>
            </div>
            <div class="flex justify-content-end gap-2 mt-2">
                <Button label="Cancelar" severity="secondary" outlined @click="showNueva = false" />
                <Button label="Guardar" icon="pi pi-save" @click="showNueva = false" />
            </div>
        </div>
    </Dialog>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
