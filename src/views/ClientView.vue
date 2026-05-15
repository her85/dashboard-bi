<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { useToast } from 'primevue/usetoast';
import type { Cliente } from '../types/cliente';
import { clientesSeed } from '../data/clientes.seed';

const toast = useToast();
const clientes = ref<Cliente[]>(clientesSeed);

const selectedClientes = ref<Cliente[]>([]);
const showExport        = ref(false);
const showNuevo         = ref(false);
const showCambioEstado  = ref(false);
const activeTab         = ref(0);

// Filtros
const filtroTexto     = ref('');
const filtroProvincia = ref<string | null>(null);
const filtroEstado    = ref<string | null>(null);

const estadoOptions = [
    { label: 'Activo',     value: 'Activo'     },
    { label: 'Inactivo',   value: 'Inactivo'   },
    { label: 'Suspendido', value: 'Suspendido' },
];

const provinciaOptions = computed(() => {
    const set = new Set(clientes.value.map(c => c.provincia));
    return [...set].sort().map(p => ({ label: p, value: p }));
});

const estadoSeverity: Record<string, string> = {
    'Activo':     'success',
    'Inactivo':   'secondary',
    'Suspendido': 'warning',
};

watch(activeTab, () => { filtroEstado.value = null; });

const clientesFiltrados = computed(() => {
    let list = clientes.value;

    if (activeTab.value === 1) list = list.filter(c => c.estado === 'Activo');
    else if (activeTab.value === 2) list = list.filter(c => c.estado === 'Inactivo');
    else if (activeTab.value === 3) list = list.filter(c => c.estado === 'Suspendido');

    if (filtroTexto.value) {
        const q = filtroTexto.value.toLowerCase();
        list = list.filter(c =>
            c.nombre.toLowerCase().includes(q) ||
            c.apellido.toLowerCase().includes(q) ||
            c.dni.includes(q) ||
            c.email.toLowerCase().includes(q) ||
            c.localidad.toLowerCase().includes(q)
        );
    }
    if (filtroProvincia.value) {
        list = list.filter(c => c.provincia === filtroProvincia.value);
    }
    if (filtroEstado.value) {
        list = list.filter(c => c.estado === filtroEstado.value);
    }

    return list;
});

const totalActivos     = computed(() => clientes.value.filter(c => c.estado === 'Activo').length);
const totalInactivos   = computed(() => clientes.value.filter(c => c.estado === 'Inactivo').length);
const totalSuspendidos = computed(() => clientes.value.filter(c => c.estado === 'Suspendido').length);

function limpiarFiltros() {
    filtroTexto.value     = '';
    filtroProvincia.value = null;
    filtroEstado.value    = null;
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
                                <div class="text-900 font-bold text-3xl">{{ clientes.length }}</div>
                            </div>
                            <i class="pi pi-users text-blue-500 text-3xl"></i>
                        </div>
                    </template>
                </Card>
            </div>
            <div class="col-12 md:col-3">
                <Card class="h-full border-left-4 border-green-500 shadow-2">
                    <template #content>
                        <div class="flex justify-content-between align-items-center">
                            <div>
                                <span class="text-500 font-medium mb-1 block">Activos</span>
                                <div class="text-900 font-bold text-3xl">{{ totalActivos }}</div>
                            </div>
                            <i class="pi pi-check-circle text-green-500 text-3xl"></i>
                        </div>
                    </template>
                </Card>
            </div>
            <div class="col-12 md:col-3">
                <Card class="h-full border-left-4 border-500 shadow-2">
                    <template #content>
                        <div class="flex justify-content-between align-items-center">
                            <div>
                                <span class="text-500 font-medium mb-1 block">Inactivos</span>
                                <div class="text-900 font-bold text-3xl">{{ totalInactivos }}</div>
                            </div>
                            <i class="pi pi-minus-circle text-500 text-3xl"></i>
                        </div>
                    </template>
                </Card>
            </div>
            <div class="col-12 md:col-3">
                <Card class="h-full border-left-4 border-yellow-500 shadow-2">
                    <template #content>
                        <div class="flex justify-content-between align-items-center">
                            <div>
                                <span class="text-500 font-medium mb-1 block">Suspendidos</span>
                                <div class="text-900 font-bold text-3xl">{{ totalSuspendidos }}</div>
                            </div>
                            <i class="pi pi-ban text-yellow-500 text-3xl"></i>
                        </div>
                    </template>
                </Card>
            </div>
        </div>

        <!-- Tabs -->
        <Tabs v-model:value="activeTab" class="surface-card border-round shadow-1">
            <TabList>
                <Tab :value="0"><i class="pi pi-list mr-2"></i>Todos</Tab>
                <Tab :value="1"><i class="pi pi-check-circle mr-2"></i>Activos</Tab>
                <Tab :value="2"><i class="pi pi-minus-circle mr-2"></i>Inactivos</Tab>
                <Tab :value="3"><i class="pi pi-ban mr-2"></i>Suspendidos</Tab>
            </TabList>
        </Tabs>

        <!-- Tabla principal -->
        <div class="border-round shadow-2 surface-card overflow-hidden">

            <!-- Toolbar -->
            <Toolbar class="border-none border-bottom-1 surface-border border-round-top">
                <template #start>
                    <span class="font-bold text-lg">Clientes</span>
                </template>
                <template #end>
                    <div class="flex gap-2">
                        <Button label="Nuevo Cliente" icon="pi pi-user-plus" size="small" @click="showNuevo = true" />
                        <Button label="Cambiar Estado" icon="pi pi-sync" severity="warning" size="small"
                            :disabled="selectedClientes.length === 0" @click="showCambioEstado = true" />
                        <Button label="Exportar" icon="pi pi-file-export" severity="success" size="small"
                            :disabled="selectedClientes.length === 0" @click="showExport = true" />
                    </div>
                </template>
            </Toolbar>

            <!-- Indicador selección múltiple -->
            <transition name="fade">
                <div v-if="selectedClientes.length > 0"
                    class="flex align-items-center justify-content-between px-3 py-2 bg-primary-100 border-bottom-1 surface-border">
                    <span class="font-semibold text-primary">
                        <i class="pi pi-check-square mr-2"></i>{{ selectedClientes.length }} seleccionados
                    </span>
                    <Button icon="pi pi-times" text rounded size="small" severity="secondary"
                        v-tooltip="'Limpiar selección'" @click="selectedClientes = []" />
                </div>
            </transition>

            <!-- Filtros -->
            <div class="flex flex-wrap gap-2 px-3 py-3 border-bottom-1 surface-border align-items-end">
                <IconField>
                    <InputIcon class="pi pi-search" />
                    <InputText v-model="filtroTexto" placeholder="Buscar nombre, DNI, email, localidad..." size="small" />
                </IconField>
                <Select v-model="filtroProvincia" :options="provinciaOptions" optionLabel="label" optionValue="value"
                    placeholder="Provincia" size="small" showClear style="width: 12rem" />
                <Select v-model="filtroEstado" :options="estadoOptions" optionLabel="label" optionValue="value"
                    placeholder="Estado" size="small" showClear style="width: 10rem" />
                <Button icon="pi pi-filter-slash" text rounded size="small" severity="secondary"
                    v-tooltip="'Limpiar filtros'" @click="limpiarFiltros" />
            </div>

            <DataTable v-model:selection="selectedClientes" :value="clientesFiltrados" dataKey="id"
                class="w-full" paginator :rows="5" :rowsPerPageOptions="[5, 15, 25]"
                paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown"
                currentPageReportTemplate="{first}-{last} de {totalRecords}">
                <Column selectionMode="multiple" headerStyle="width: 3rem"></Column>
                <Column header="Cliente" sortable sortField="apellido">
                    <template #body="{ data }">
                        <div class="flex align-items-center gap-2">
                            <Avatar :label="data.nombre[0] + data.apellido[0]" shape="circle" size="normal"
                                class="bg-primary-100 text-primary font-bold" />
                            <div>
                                <div class="font-semibold">{{ data.apellido }}, {{ data.nombre }}</div>
                                <div class="text-500 text-sm">{{ data.email }}</div>
                            </div>
                        </div>
                    </template>
                </Column>
                <Column field="dni" header="DNI" style="width: 9rem"></Column>
                <Column field="telefono" header="Teléfono" style="width: 10rem"></Column>
                <Column header="Localidad" sortable sortField="localidad">
                    <template #body="{ data }">
                        <div>
                            <div>{{ data.localidad }}</div>
                            <div class="text-500 text-sm">{{ data.provincia }}</div>
                        </div>
                    </template>
                </Column>
                <Column field="fechaAlta" header="Alta" sortable style="width: 8rem"></Column>
                <Column field="polizasActivas" header="Pólizas" sortable style="width: 6rem">
                    <template #body="{ data }">
                        <Badge :value="data.polizasActivas"
                            :severity="data.polizasActivas > 0 ? 'success' : 'secondary'" />
                    </template>
                </Column>
                <Column field="estado" header="Estado" sortable style="width: 8rem">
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
            <p>¿En qué formato deseas exportar los <b>{{ selectedClientes.length }}</b> clientes seleccionados?</p>
            <div class="flex justify-content-between">
                <Button label="PDF" icon="pi pi-file-pdf" severity="danger" class="flex-grow-1 mr-2" @click="proximamente" />
                <Button label="Excel" icon="pi pi-file-excel" severity="success" class="flex-grow-1" @click="proximamente" />
            </div>
        </div>
    </Dialog>

    <!-- Dialog: Cambiar Estado -->
    <Dialog v-model:visible="showCambioEstado" header="Cambiar Estado" modal class="w-11 md:w-30rem">
        <div class="flex flex-column gap-3">
            <p>Selecciona el nuevo estado para los <b>{{ selectedClientes.length }}</b> clientes seleccionados:</p>
            <div class="flex flex-column gap-2">
                <Button v-for="opt in estadoOptions" :key="opt.value" :label="opt.label"
                    :severity="estadoSeverity[opt.value] as any" outlined class="w-full"
                    @click="proximamente(); showCambioEstado = false" />
            </div>
        </div>
    </Dialog>

    <!-- Dialog: Nuevo Cliente -->
    <Dialog v-model:visible="showNuevo" header="Nuevo Cliente" modal class="w-11 md:w-40rem">
        <div class="flex flex-column gap-3">
            <div class="grid">
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Nombre</label>
                    <InputText class="w-full" placeholder="Nombre" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Apellido</label>
                    <InputText class="w-full" placeholder="Apellido" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">DNI</label>
                    <InputText class="w-full" placeholder="00.000.000" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Teléfono</label>
                    <InputText class="w-full" placeholder="11-0000-0000" />
                </div>
                <div class="col-12">
                    <label class="block mb-1 font-medium">Email</label>
                    <InputText class="w-full" placeholder="correo@dominio.com" />
                </div>
                <div class="col-12">
                    <label class="block mb-1 font-medium">Dirección</label>
                    <InputText class="w-full" placeholder="Calle 1234" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Localidad</label>
                    <InputText class="w-full" placeholder="Localidad" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Provincia</label>
                    <InputText class="w-full" placeholder="Provincia" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Estado</label>
                    <Select :options="estadoOptions" optionLabel="label" optionValue="value" class="w-full" placeholder="Seleccionar" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Fecha de Alta</label>
                    <DatePicker class="w-full" dateFormat="dd/mm/yy" showIcon />
                </div>
            </div>
            <div class="flex justify-content-end gap-2 mt-2">
                <Button label="Cancelar" severity="secondary" outlined @click="showNuevo = false" />
                <Button label="Guardar" icon="pi pi-save" @click="showNuevo = false" />
            </div>
        </div>
    </Dialog>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
