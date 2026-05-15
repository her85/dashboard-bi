<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { useToast } from 'primevue/usetoast';
import type { Poliza } from '../types/poliza';
import { polizasSeed } from '../data/polizas.seed';

const toast = useToast();
const polizas = ref<Poliza[]>(polizasSeed);

const selectedPolizas = ref<Poliza[]>([]);
const showExport       = ref(false);
const showNueva        = ref(false);
const showCambioEstado = ref(false);
const activeTab        = ref(0);

// Filtros
const filtroTexto      = ref('');
const filtroDominio    = ref('');
const filtroEstado     = ref<string | null>(null);
const filtroCobertura  = ref<string | null>(null);
const filtroFechaDesde = ref<Date | null>(null);
const filtroFechaHasta = ref<Date | null>(null);

const estadoOptions = [
    { label: 'Activa',    value: 'Activa'    },
    { label: 'Vencida',   value: 'Vencida'   },
    { label: 'Cancelada', value: 'Cancelada' },
];

const coberturaOptions = [
    { label: 'Terceros',    value: 'Terceros'    },
    { label: 'Todo Riesgo', value: 'Todo Riesgo' },
    { label: 'Robo',        value: 'Robo'        },
    { label: 'Granizo',     value: 'Granizo'     },
];

const estadoSeverity: Record<string, string> = {
    'Activa':    'success',
    'Vencida':   'warning',
    'Cancelada': 'danger',
};

watch(activeTab, () => { filtroEstado.value = null; });

function parseDate(str: string): Date {
    const [y, m, d] = str.split('-').map(Number);
    return new Date(y, m - 1, d);
}

const polizasFiltradas = computed(() => {
    let list = polizas.value;

    if (activeTab.value === 1) list = list.filter(p => p.estado === 'Activa');
    else if (activeTab.value === 2) list = list.filter(p => p.estado === 'Vencida');
    else if (activeTab.value === 3) list = list.filter(p => p.estado === 'Cancelada');

    if (filtroTexto.value) {
        const q = filtroTexto.value.toLowerCase();
        list = list.filter(p =>
            p.numero.toLowerCase().includes(q) ||
            p.dominio.toLowerCase().includes(q) ||
            p.asegurado.toLowerCase().includes(q) ||
            p.vehiculo.toLowerCase().includes(q)
        );
    }
    if (filtroDominio.value) {
        list = list.filter(p => p.dominio.toLowerCase().includes(filtroDominio.value.toLowerCase()));
    }
    if (filtroEstado.value) {
        list = list.filter(p => p.estado === filtroEstado.value);
    }
    if (filtroCobertura.value) {
        list = list.filter(p => p.cobertura === filtroCobertura.value);
    }
    if (filtroFechaDesde.value) {
        list = list.filter(p => parseDate(p.vencimiento) >= filtroFechaDesde.value!);
    }
    if (filtroFechaHasta.value) {
        list = list.filter(p => parseDate(p.vencimiento) <= filtroFechaHasta.value!);
    }

    return list;
});

const totalActivas    = computed(() => polizas.value.filter(p => p.estado === 'Activa').length);
const totalVencidas   = computed(() => polizas.value.filter(p => p.estado === 'Vencida').length);
const totalCanceladas = computed(() => polizas.value.filter(p => p.estado === 'Cancelada').length);

function limpiarFiltros() {
    filtroTexto.value      = '';
    filtroDominio.value    = '';
    filtroEstado.value     = null;
    filtroCobertura.value  = null;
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
            <div class="col-12 md:col-3">
                <Card class="h-full border-left-4 border-blue-500 shadow-2">
                    <template #content>
                        <div class="flex justify-content-between align-items-center">
                            <div>
                                <span class="text-500 font-medium mb-1 block">Total</span>
                                <div class="text-900 font-bold text-3xl">{{ polizas.length }}</div>
                            </div>
                            <i class="pi pi-shield text-blue-500 text-3xl"></i>
                        </div>
                    </template>
                </Card>
            </div>
            <div class="col-12 md:col-3">
                <Card class="h-full border-left-4 border-green-500 shadow-2">
                    <template #content>
                        <div class="flex justify-content-between align-items-center">
                            <div>
                                <span class="text-500 font-medium mb-1 block">Activas</span>
                                <div class="text-900 font-bold text-3xl">{{ totalActivas }}</div>
                            </div>
                            <i class="pi pi-check-circle text-green-500 text-3xl"></i>
                        </div>
                    </template>
                </Card>
            </div>
            <div class="col-12 md:col-3">
                <Card class="h-full border-left-4 border-yellow-500 shadow-2">
                    <template #content>
                        <div class="flex justify-content-between align-items-center">
                            <div>
                                <span class="text-500 font-medium mb-1 block">Vencidas</span>
                                <div class="text-900 font-bold text-3xl">{{ totalVencidas }}</div>
                            </div>
                            <i class="pi pi-clock text-yellow-500 text-3xl"></i>
                        </div>
                    </template>
                </Card>
            </div>
            <div class="col-12 md:col-3">
                <Card class="h-full border-left-4 border-red-500 shadow-2">
                    <template #content>
                        <div class="flex justify-content-between align-items-center">
                            <div>
                                <span class="text-500 font-medium mb-1 block">Canceladas</span>
                                <div class="text-900 font-bold text-3xl">{{ totalCanceladas }}</div>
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
                <Tab :value="0"><i class="pi pi-list mr-2"></i>Todas</Tab>
                <Tab :value="1"><i class="pi pi-check-circle mr-2"></i>Activas</Tab>
                <Tab :value="2"><i class="pi pi-clock mr-2"></i>Vencidas</Tab>
                <Tab :value="3"><i class="pi pi-times-circle mr-2"></i>Canceladas</Tab>
            </TabList>
        </Tabs>

        <!-- Tabla principal -->
        <div class="border-round shadow-2 surface-card overflow-hidden">

            <!-- Toolbar -->
            <Toolbar class="border-none border-bottom-1 surface-border border-round-top">
                <template #start>
                    <span class="font-bold text-lg">Pólizas</span>
                </template>
                <template #end>
                    <div class="flex gap-2">
                        <Button label="Nueva Póliza" icon="pi pi-plus" size="small" @click="showNueva = true" />
                        <Button label="Cambiar Estado" icon="pi pi-sync" severity="warning" size="small"
                            :disabled="selectedPolizas.length === 0" @click="showCambioEstado = true" />
                        <Button label="Exportar" icon="pi pi-file-export" severity="success" size="small"
                            :disabled="selectedPolizas.length === 0" @click="showExport = true" />
                    </div>
                </template>
            </Toolbar>

            <!-- Indicador selección múltiple -->
            <transition name="fade">
                <div v-if="selectedPolizas.length > 0"
                    class="flex align-items-center justify-content-between px-3 py-2 bg-primary-100 border-bottom-1 surface-border">
                    <span class="font-semibold text-primary">
                        <i class="pi pi-check-square mr-2"></i>{{ selectedPolizas.length }} seleccionadas
                    </span>
                    <Button icon="pi pi-times" text rounded size="small" severity="secondary"
                        v-tooltip="'Limpiar selección'" @click="selectedPolizas = []" />
                </div>
            </transition>

            <!-- Filtros -->
            <div class="flex flex-wrap gap-2 px-3 py-3 border-bottom-1 surface-border align-items-end">
                <IconField>
                    <InputIcon class="pi pi-search" />
                    <InputText v-model="filtroTexto" placeholder="Buscar número, asegurado, dominio..." size="small" />
                </IconField>
                <IconField>
                    <InputIcon class="pi pi-car" />
                    <InputText v-model="filtroDominio" placeholder="Dominio" size="small" style="width: 10rem" />
                </IconField>
                <Select v-model="filtroEstado" :options="estadoOptions" optionLabel="label" optionValue="value"
                    placeholder="Estado" size="small" showClear style="width: 10rem" />
                <Select v-model="filtroCobertura" :options="coberturaOptions" optionLabel="label" optionValue="value"
                    placeholder="Cobertura" size="small" showClear style="width: 12rem" />
                <DatePicker v-model="filtroFechaDesde" placeholder="Vence desde" dateFormat="dd/mm/yy" size="small"
                    showIcon style="width: 12rem" />
                <DatePicker v-model="filtroFechaHasta" placeholder="Vence hasta" dateFormat="dd/mm/yy" size="small"
                    showIcon style="width: 12rem" />
                <Button icon="pi pi-filter-slash" text rounded size="small" severity="secondary"
                    v-tooltip="'Limpiar filtros'" @click="limpiarFiltros" />
            </div>

            <DataTable v-model:selection="selectedPolizas" :value="polizasFiltradas" dataKey="id"
                class="w-full" paginator :rows="5" :rowsPerPageOptions="[5, 15, 25]"
                paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown"
                currentPageReportTemplate="{first}-{last} de {totalRecords}">
                <Column selectionMode="multiple" headerStyle="width: 3rem"></Column>
                <Column field="numero" header="N° Póliza" style="width: 8rem" class="font-bold"></Column>
                <Column field="dominio" header="Dominio" sortable class="font-bold"></Column>
                <Column field="asegurado" header="Asegurado" sortable></Column>
                <Column field="vehiculo" header="Vehículo" sortable></Column>
                <Column field="cobertura" header="Cobertura" sortable></Column>
                <Column field="vencimiento" header="Vencimiento" sortable style="width: 8rem"></Column>
                <Column field="prima" header="Prima" sortable>
                    <template #body="{ data }">
                        {{ formatARS(data.prima) }}
                    </template>
                </Column>
                <Column field="estado" header="Estado" sortable>
                    <template #body="{ data }">
                        <Tag :value="data.estado" :severity="estadoSeverity[data.estado]" />
                    </template>
                </Column>
                <Column header="Acciones" style="width: 7rem">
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
            <p>¿En qué formato deseas exportar las <b>{{ selectedPolizas.length }}</b> pólizas seleccionadas?</p>
            <div class="flex justify-content-between">
                <Button label="PDF" icon="pi pi-file-pdf" severity="danger" class="flex-grow-1 mr-2" @click="proximamente" />
                <Button label="Excel" icon="pi pi-file-excel" severity="success" class="flex-grow-1" @click="proximamente" />
            </div>
        </div>
    </Dialog>

    <!-- Dialog: Cambiar Estado -->
    <Dialog v-model:visible="showCambioEstado" header="Cambiar Estado" modal class="w-11 md:w-30rem">
        <div class="flex flex-column gap-3">
            <p>Selecciona el nuevo estado para las <b>{{ selectedPolizas.length }}</b> pólizas seleccionadas:</p>
            <div class="flex flex-column gap-2">
                <Button v-for="opt in estadoOptions" :key="opt.value" :label="opt.label"
                    :severity="estadoSeverity[opt.value] as any" outlined class="w-full"
                    @click="proximamente(); showCambioEstado = false" />
            </div>
        </div>
    </Dialog>

    <!-- Dialog: Nueva Póliza -->
    <Dialog v-model:visible="showNueva" header="Nueva Póliza" modal class="w-11 md:w-40rem">
        <div class="flex flex-column gap-3">
            <div class="grid">
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">N° Póliza</label>
                    <InputText class="w-full" placeholder="POL-00000" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Dominio</label>
                    <InputText class="w-full" placeholder="Ej: AF-123-ZZ" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Asegurado</label>
                    <InputText class="w-full" placeholder="Apellido, Nombre" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Vehículo</label>
                    <InputText class="w-full" placeholder="Marca Modelo" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Cobertura</label>
                    <Select :options="coberturaOptions" optionLabel="label" optionValue="value" class="w-full" placeholder="Seleccionar" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Estado</label>
                    <Select :options="estadoOptions" optionLabel="label" optionValue="value" class="w-full" placeholder="Seleccionar" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Fecha inicio</label>
                    <DatePicker class="w-full" dateFormat="dd/mm/yy" showIcon />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Vencimiento</label>
                    <DatePicker class="w-full" dateFormat="dd/mm/yy" showIcon />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Prima (ARS)</label>
                    <InputText class="w-full" placeholder="0.00" />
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
