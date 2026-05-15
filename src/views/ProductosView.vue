<script setup lang="ts">
import { ref, computed } from 'vue';
import { useToast } from 'primevue/usetoast';
import type { Producto } from '../types/producto';
import { productosSeed } from '../data/productos.seed';

const toast = useToast();
const productos = ref<Producto[]>(productosSeed);
const selectedProductos = ref<Producto[]>([]);
const showNew = ref(false);
const activeTab = ref(0);
const filterText = ref('');
const filterEstado = ref<string | null>(null);

const estadoOptions = [
    { label: 'Activo', value: 'Activo' },
    { label: 'Inactivo', value: 'Inactivo' },
    { label: 'Borrador', value: 'Borrador' },
];
const estadoSeverity: Record<string, string> = {
    'Activo': 'success',
    'Inactivo': 'secondary',
    'Borrador': 'warn',
};
const coberturaSeverity: Record<string, string> = {
    'Auto': 'info',
    'Hogar': 'success',
    'Vida': 'warn',
    'Accidentes': 'danger',
    'Comercio': 'secondary',
};

const filteredProductos = computed(() => {
    let list = productos.value;
    if (activeTab.value === 1) list = list.filter(p => p.cobertura === 'Auto');
    else if (activeTab.value === 2) list = list.filter(p => p.cobertura === 'Hogar');
    else if (activeTab.value === 3) list = list.filter(p => p.cobertura === 'Vida');
    else if (activeTab.value === 4) list = list.filter(p => p.cobertura === 'Accidentes');
    else if (activeTab.value === 5) list = list.filter(p => p.cobertura === 'Comercio');
    if (filterText.value) {
        const q = filterText.value.toLowerCase();
        list = list.filter(p => p.nombre.toLowerCase().includes(q) || p.descripcion.toLowerCase().includes(q));
    }
    if (filterEstado.value) list = list.filter(p => p.estado === filterEstado.value);
    return list;
});

const totalActivos = computed(() => productos.value.filter(p => p.estado === 'Activo').length);
const totalPolizasActivas = computed(() => productos.value.reduce((s, p) => s + p.polizasActivas, 0));
const primaPromedio = computed(() => {
    const activos = productos.value.filter(p => p.estado === 'Activo');
    if (!activos.length) return 0;
    return Math.round(activos.reduce((s, p) => s + p.primaBase, 0) / activos.length);
});

function formatCurrency(v: number) {
    return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(v);
}
function formatDate(str: string) {
    if (!str) return '—';
    const [y, m, d] = str.split('-');
    return `${d}/${m}/${y}`;
}
function clearFilters() {
    filterText.value = '';
    filterEstado.value = null;
}
function comingSoon() {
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
                                <span class="text-500 font-medium mb-1 block">Total productos</span>
                                <div class="text-900 font-bold text-3xl">{{ productos.length }}</div>
                            </div>
                            <i class="pi pi-box text-blue-500 text-3xl"></i>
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
                <Card class="h-full border-left-4 border-indigo-500 shadow-2">
                    <template #content>
                        <div class="flex justify-content-between align-items-center">
                            <div>
                                <span class="text-500 font-medium mb-1 block">Pólizas activas</span>
                                <div class="text-900 font-bold text-3xl">{{ totalPolizasActivas }}</div>
                            </div>
                            <i class="pi pi-shield text-indigo-500 text-3xl"></i>
                        </div>
                    </template>
                </Card>
            </div>
            <div class="col-12 md:col-3">
                <Card class="h-full border-left-4 border-amber-500 shadow-2">
                    <template #content>
                        <div class="flex justify-content-between align-items-center">
                            <div>
                                <span class="text-500 font-medium mb-1 block">Prima promedio</span>
                                <div class="text-900 font-bold text-2xl">{{ formatCurrency(primaPromedio) }}</div>
                            </div>
                            <i class="pi pi-dollar text-amber-500 text-3xl"></i>
                        </div>
                    </template>
                </Card>
            </div>
        </div>

        <!-- Tabs por cobertura -->
        <Tabs v-model:value="activeTab" class="surface-card border-round shadow-1">
            <TabList>
                <Tab :value="0"><i class="pi pi-list mr-2"></i>Todos</Tab>
                <Tab :value="1"><i class="pi pi-car mr-2"></i>Auto</Tab>
                <Tab :value="2"><i class="pi pi-home mr-2"></i>Hogar</Tab>
                <Tab :value="3"><i class="pi pi-heart mr-2"></i>Vida</Tab>
                <Tab :value="4"><i class="pi pi-bolt mr-2"></i>Accidentes</Tab>
                <Tab :value="5"><i class="pi pi-building mr-2"></i>Comercio</Tab>
            </TabList>
        </Tabs>

        <!-- Tabla -->
        <div class="border-round shadow-2 surface-card overflow-hidden">
            <Toolbar class="border-none border-bottom-1 surface-border border-round-top">
                <template #start>
                    <span class="font-bold text-lg">Catálogo de Productos</span>
                </template>
                <template #end>
                    <div class="flex gap-2">
                        <Button label="Nuevo producto" icon="pi pi-plus" size="small" @click="showNew = true" />
                    </div>
                </template>
            </Toolbar>

            <div class="flex flex-wrap gap-2 px-3 py-3 border-bottom-1 surface-border align-items-end">
                <IconField>
                    <InputIcon class="pi pi-search" />
                    <InputText v-model="filterText" placeholder="Nombre o descripción..." size="small" />
                </IconField>
                <Select v-model="filterEstado" :options="estadoOptions" optionLabel="label" optionValue="value"
                    placeholder="Estado" size="small" showClear style="width: 10rem" />
                <Button icon="pi pi-filter-slash" text rounded size="small" severity="secondary"
                    v-tooltip="'Limpiar filtros'" @click="clearFilters" />
            </div>

            <DataTable v-model:selection="selectedProductos" :value="filteredProductos" dataKey="id" class="w-full"
                paginator :rows="10" :rowsPerPageOptions="[5, 10, 25]"
                paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown">
                <Column selectionMode="multiple" headerStyle="width: 3rem"></Column>
                <Column field="nombre" header="Producto" sortable>
                    <template #body="{ data }">
                        <div>
                            <div class="font-semibold">{{ data.nombre }}</div>
                            <div class="text-500 text-sm">{{ data.descripcion }}</div>
                        </div>
                    </template>
                </Column>
                <Column field="cobertura" header="Cobertura" sortable style="width: 9rem">
                    <template #body="{ data }">
                        <Tag :value="data.cobertura" :severity="coberturaSeverity[data.cobertura]" />
                    </template>
                </Column>
                <Column field="primaBase" header="Prima base" sortable style="width: 10rem">
                    <template #body="{ data }">
                        <span class="font-semibold text-primary">{{ formatCurrency(data.primaBase) }}</span>
                    </template>
                </Column>
                <Column field="deducible" header="Deducible" sortable style="width: 9rem">
                    <template #body="{ data }">{{ formatCurrency(data.deducible) }}</template>
                </Column>
                <Column field="sumaAseguradaMax" header="Suma máx." sortable style="width: 10rem">
                    <template #body="{ data }">{{ formatCurrency(data.sumaAseguradaMax) }}</template>
                </Column>
                <Column field="polizasActivas" header="Pólizas" sortable style="width: 7rem">
                    <template #body="{ data }">
                        <span class="font-bold">{{ data.polizasActivas }}</span>
                    </template>
                </Column>
                <Column field="fechaCreacion" header="Creación" sortable style="width: 8rem">
                    <template #body="{ data }">{{ formatDate(data.fechaCreacion) }}</template>
                </Column>
                <Column field="estado" header="Estado" sortable style="width: 8rem">
                    <template #body="{ data }">
                        <Tag :value="data.estado" :severity="estadoSeverity[data.estado]" />
                    </template>
                </Column>
                <Column header="Acciones" style="width: 8rem">
                    <template #body>
                        <div class="flex gap-1">
                            <Button icon="pi pi-eye" text rounded size="small" severity="info"
                                v-tooltip="'Ver detalle'" @click="comingSoon" />
                            <Button icon="pi pi-pencil" text rounded size="small" severity="warning"
                                v-tooltip="'Editar'" @click="comingSoon" />
                            <Button icon="pi pi-trash" text rounded size="small" severity="danger"
                                v-tooltip="'Eliminar'" @click="comingSoon" />
                        </div>
                    </template>
                </Column>
            </DataTable>
        </div>
    </div>

    <!-- Dialog: Nuevo producto -->
    <Dialog v-model:visible="showNew" header="Nuevo producto" modal class="w-11 md:w-40rem">
        <div class="flex flex-column gap-3">
            <div class="grid">
                <div class="col-12">
                    <label class="block mb-1 font-medium">Nombre</label>
                    <InputText class="w-full" placeholder="Nombre comercial del producto" />
                </div>
                <div class="col-12">
                    <label class="block mb-1 font-medium">Descripción</label>
                    <InputText class="w-full" placeholder="Descripción breve de coberturas" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Cobertura</label>
                    <Select :options="['Auto','Hogar','Vida','Accidentes','Comercio'].map(v=>({label:v,value:v}))"
                        optionLabel="label" optionValue="value" class="w-full" placeholder="Seleccionar" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Estado</label>
                    <Select :options="estadoOptions" optionLabel="label" optionValue="value" class="w-full" placeholder="Seleccionar" />
                </div>
                <div class="col-12 md:col-4">
                    <label class="block mb-1 font-medium">Prima base</label>
                    <InputText class="w-full" placeholder="0.00" />
                </div>
                <div class="col-12 md:col-4">
                    <label class="block mb-1 font-medium">Deducible</label>
                    <InputText class="w-full" placeholder="0.00" />
                </div>
                <div class="col-12 md:col-4">
                    <label class="block mb-1 font-medium">Suma aseg. máx.</label>
                    <InputText class="w-full" placeholder="0.00" />
                </div>
            </div>
            <div class="flex justify-content-end gap-2 mt-2">
                <Button label="Cancelar" severity="secondary" outlined @click="showNew = false" />
                <Button label="Guardar" icon="pi pi-save" @click="showNew = false" />
            </div>
        </div>
    </Dialog>
</template>
