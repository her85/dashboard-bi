<!--
╔══════════════════════════════════════════════════════════════════════════════╗
║  TEMPLATE GENÉRICO DE VISTA — claims-app                                     ║
║                                                                              ║
║  Cómo usar este template:                                                    ║
║  1. Duplica este archivo con el nombre de tu nueva vista, ej: PagosView.vue  ║
║  2. Reemplaza todos los textos marcados con  ← CAMBIAR                       ║
║  3. Define tu propio tipo en src/types/ y seed en src/data/                  ║
║  4. Agrega la ruta en src/router/index.ts                                    ║
║  5. Agrega el ítem de menú en src/layouts/MainLayout.vue                     ║
╚══════════════════════════════════════════════════════════════════════════════╝

  Convención de nombres:
  · Variables, funciones, computed y clases → inglés
  · Comentarios, labels, placeholders y texto visible → castellano
-->

<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { useToast } from 'primevue/usetoast';

// ── 1. TIPO ────────────────────────────────────────────────────────────────────
// Reemplaza con tu interfaz real desde src/types/tuTipo.ts
// import type { YourType } from '../types/yourType';
// import { yourSeed } from '../data/yourSeed';

// Tipo provisional — ELIMINAR cuando tengas tu tipo real
interface Item {
    id: string;
    name: string;
    description: string;
    category: string;
    status: 'Activo' | 'Inactivo' | 'Pendiente';
    date: string;
    amount: number;
}

// ── 2. SEED / DATOS ────────────────────────────────────────────────────────────
// Reemplaza con: const items = ref<YourType[]>(yourSeed);
const items = ref<Item[]>([
    { id: '1', name: 'Ítem de ejemplo 1', description: 'Descripción breve', category: 'Categoría A', status: 'Activo', date: '2026-01-15', amount: 150000 },
    { id: '2', name: 'Ítem de ejemplo 2', description: 'Descripción breve', category: 'Categoría B', status: 'Inactivo', date: '2026-02-20', amount: 80000 },
    { id: '3', name: 'Ítem de ejemplo 3', description: 'Descripción breve', category: 'Categoría A', status: 'Pendiente', date: '2026-03-05', amount: 220000 },
    { id: '4', name: 'Ítem de ejemplo 4', description: 'Descripción breve', category: 'Categoría C', status: 'Activo', date: '2026-03-18', amount: 95000 },
    { id: '5', name: 'Ítem de ejemplo 5', description: 'Descripción breve', category: 'Categoría B', status: 'Activo', date: '2026-04-01', amount: 310000 },
]);

const toast = useToast();

// ── 3. ESTADO DE UI ────────────────────────────────────────────────────────────
const selectedItems = ref<Item[]>([]);
const showNew = ref(false);
const showEdit = ref(false);
const showChangeStatus = ref(false);
const showExport = ref(false);
const activeTab = ref(0);

// ── 4. FILTROS ─────────────────────────────────────────────────────────────────
const filterText = ref('');
const filterCategory = ref<string | null>(null);
const filterStatus = ref<string | null>(null);

// ── 5. OPCIONES DE SELECTORES ──────────────────────────────────────────────────
// ← CAMBIAR: ajusta labels/values a tu dominio
const statusOptions = [
    { label: 'Activo', value: 'Activo' },
    { label: 'Inactivo', value: 'Inactivo' },
    { label: 'Pendiente', value: 'Pendiente' },
];

const categoryOptions = [
    { label: 'Categoría A', value: 'Categoría A' },
    { label: 'Categoría B', value: 'Categoría B' },
    { label: 'Categoría C', value: 'Categoría C' },
];

// ← CAMBIAR: ajusta severities a tu paleta
const statusSeverity: Record<string, string> = {
    'Activo': 'success',
    'Inactivo': 'secondary',
    'Pendiente': 'warning',
};

// ── 6. LIMPIAR FILTROS AL CAMBIAR TAB ─────────────────────────────────────────
watch(activeTab, () => {
    filterStatus.value = null;
    filterCategory.value = null;
});

// ── 7. COMPUTED: LISTA FILTRADA ────────────────────────────────────────────────
const filteredItems = computed(() => {
    let list = items.value;

    // ← CAMBIAR: ajusta tabs a tus estados
    if (activeTab.value === 1) list = list.filter(i => i.status === 'Activo');
    else if (activeTab.value === 2) list = list.filter(i => i.status === 'Inactivo');
    else if (activeTab.value === 3) list = list.filter(i => i.status === 'Pendiente');

    // ← CAMBIAR: campos sobre los que busca el texto libre
    if (filterText.value) {
        const q = filterText.value.toLowerCase();
        list = list.filter(i =>
            i.name.toLowerCase().includes(q) ||
            i.description.toLowerCase().includes(q)
        );
    }

    if (filterCategory.value) list = list.filter(i => i.category === filterCategory.value);
    if (filterStatus.value) list = list.filter(i => i.status === filterStatus.value);

    return list;
});

// ── 8. COMPUTED: KPIs ──────────────────────────────────────────────────────────
// ← CAMBIAR: define los KPIs relevantes para tu entidad
const totalActive = computed(() => items.value.filter(i => i.status === 'Activo').length);
const totalInactive = computed(() => items.value.filter(i => i.status === 'Inactivo').length);
const totalPending = computed(() => items.value.filter(i => i.status === 'Pendiente').length);
const totalAmount = computed(() => items.value.reduce((acc, i) => acc + i.amount, 0));

// ── 9. HELPERS ─────────────────────────────────────────────────────────────────
function clearFilters() {
    filterText.value = '';
    filterCategory.value = null;
    filterStatus.value = null;
}

function formatCurrency(value: number) {
    return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(value);
}

function formatDate(str: string) {
    if (!str) return '—';
    const [y, m, d] = str.split('-');
    return `${d}/${m}/${y}`;
}

function comingSoon() {
    toast.add({ severity: 'info', summary: 'Próximamente', detail: 'Esta funcionalidad estará disponible próximamente.', life: 3000 });
}
</script>

<template>
    <transition name="page-slide" mode="out-in">

    <!-- ══════════════════════════════════════════════════════════════════════
         VISTA: Lista principal
         ══════════════════════════════════════════════════════════════════════ -->
    <div v-if="!showNew" key="list" class="flex flex-column gap-4">

        <!-- ═══════════════════════════════════════════════════════════════════
             KPIs  ← CAMBIAR: iconos, labels y colores
             ═══════════════════════════════════════════════════════════════════ -->
        <div class="grid flex-shrink-0">
            <div class="col-12 md:col-3">
                <Card class="h-full border-left-4 border-blue-500 shadow-2">
                    <template #content>
                        <div class="flex justify-content-between align-items-center">
                            <div>
                                <span class="text-500 font-medium mb-1 block">Total</span> <!-- ← CAMBIAR label -->
                                <div class="text-900 font-bold text-3xl">{{ items.length }}</div>
                            </div>
                            <i class="pi pi-inbox text-blue-500 text-3xl"></i> <!-- ← CAMBIAR icono -->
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
                                <div class="text-900 font-bold text-3xl">{{ totalActive }}</div>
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
                                <div class="text-900 font-bold text-3xl">{{ totalInactive }}</div>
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
                                <span class="text-500 font-medium mb-1 block">Pendientes</span>
                                <div class="text-900 font-bold text-3xl">{{ totalPending }}</div>
                            </div>
                            <i class="pi pi-clock text-yellow-500 text-3xl"></i>
                        </div>
                    </template>
                </Card>
            </div>
        </div>

        <!-- ═══════════════════════════════════════════════════════════════════
             Opcional: KPI de monto/métrica numérica  ← ELIMINAR si no aplica
             ═══════════════════════════════════════════════════════════════════ -->
        <div class="surface-card border-round shadow-1 px-4 py-3 flex align-items-center gap-3">
            <i class="pi pi-dollar text-indigo-500 text-2xl"></i>
            <div>
                <span class="text-500 text-sm block">Monto total</span> <!-- ← CAMBIAR label -->
                <span class="font-bold text-xl text-900">{{ formatCurrency(totalAmount) }}</span>
            </div>
        </div>

        <!-- ═══════════════════════════════════════════════════════════════════
             TABS  ← CAMBIAR: labels e ícono por estado
             ═══════════════════════════════════════════════════════════════════ -->
        <Tabs v-model:value="activeTab" class="surface-card border-round shadow-1">
            <TabList>
                <Tab :value="0"><i class="pi pi-list mr-2"></i>Todos</Tab>
                <Tab :value="1"><i class="pi pi-check-circle mr-2"></i>Activos</Tab>
                <Tab :value="2"><i class="pi pi-minus-circle mr-2"></i>Inactivos</Tab>
                <Tab :value="3"><i class="pi pi-clock mr-2"></i>Pendientes</Tab>
            </TabList>
        </Tabs>

        <!-- ═══════════════════════════════════════════════════════════════════
             TABLA PRINCIPAL
             ═══════════════════════════════════════════════════════════════════ -->
        <div class="border-round shadow-2 surface-card overflow-hidden">

            <!-- Toolbar ← CAMBIAR: label del botón "Nuevo" e icono -->
            <Toolbar class="border-none border-bottom-1 surface-border border-round-top">
                <template #start>
                    <span class="font-bold text-lg">Ítems</span> <!-- ← CAMBIAR nombre de la entidad -->
                </template>
                <template #end>
                    <div class="flex gap-2">
                        <Button label="Nuevo" icon="pi pi-plus" size="small" @click="showNew = true" />
                        <Button label="Cambiar Estado" icon="pi pi-sync" size="small" severity="warning"
                            :disabled="selectedItems.length === 0" @click="showChangeStatus = true" />
                        <Button label="Exportar" icon="pi pi-file-export" size="small" severity="success"
                            :disabled="selectedItems.length === 0" @click="showExport = true" />
                    </div>
                </template>
            </Toolbar>

            <!-- Indicador selección múltiple -->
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

            <!-- Filtros ← CAMBIAR: agrega/quita filtros según campos de tu entidad -->
            <div class="flex flex-wrap gap-2 px-3 py-3 border-bottom-1 surface-border align-items-end">
                <IconField>
                    <InputIcon class="pi pi-search" />
                    <InputText v-model="filterText" placeholder="Buscar..." size="small" />
                    <!-- ← CAMBIAR placeholder -->
                </IconField>
                <Select v-model="filterCategory" :options="categoryOptions" optionLabel="label" optionValue="value"
                    placeholder="Categoría" size="small" showClear style="width: 11rem" /> <!-- ← CAMBIAR o eliminar -->
                <Select v-model="filterStatus" :options="statusOptions" optionLabel="label" optionValue="value"
                    placeholder="Estado" size="small" showClear style="width: 10rem" />
                <Button icon="pi pi-filter-slash" text rounded size="small" severity="secondary"
                    v-tooltip="'Limpiar filtros'" @click="clearFilters" />
            </div>

            <!-- DataTable ← CAMBIAR: columnas según campos de tu entidad -->
            <DataTable v-model:selection="selectedItems" :value="filteredItems" dataKey="id" class="w-full" paginator
                :rows="10" :rowsPerPageOptions="[5, 10, 25]"
                paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown"
                currentPageReportTemplate="{first}-{last} de {totalRecords}">

                <Column selectionMode="multiple" headerStyle="width: 3rem"></Column>

                <!-- ← CAMBIAR: define columnas propias de tu entidad -->
                <Column field="name" header="Nombre" sortable></Column>
                <Column field="description" header="Descripción" sortable></Column>
                <Column field="category" header="Categoría" sortable style="width: 9rem"></Column>

                <Column field="date" header="Fecha" sortable style="width: 8rem">
                    <template #body="{ data }">{{ formatDate(data.date) }}</template>
                </Column>

                <Column field="amount" header="Monto" sortable style="width: 10rem">
                    <template #body="{ data }">
                        <span class="font-semibold text-primary">{{ formatCurrency(data.amount) }}</span>
                    </template>
                </Column>

                <Column field="status" header="Estado" sortable style="width: 8rem">
                    <template #body="{ data }">
                        <Tag :value="data.status" :severity="statusSeverity[data.status]" />
                    </template>
                </Column>

                <Column header="Acciones" style="width: 8rem">
                    <template #body>
                        <div class="flex gap-1">
                            <Button icon="pi pi-eye" text rounded size="small" severity="info" v-tooltip="'Ver detalle'"
                                @click="comingSoon" />
                            <Button icon="pi pi-pencil" text rounded size="small" severity="warning"
                                v-tooltip="'Editar'" @click="showEdit = true; comingSoon()" />
                            <Button icon="pi pi-trash" text rounded size="small" severity="danger"
                                v-tooltip="'Eliminar'" @click="comingSoon" />
                        </div>
                    </template>
                </Column>

            </DataTable>
        </div>

    </div>

    <!-- ══════════════════════════════════════════════════════════════════════
         VISTA: Nuevo registro  ← CAMBIAR: título, breadcrumb y campos
         Ocupa el área completa del <main> — sidebar y topbar siguen visibles
         ══════════════════════════════════════════════════════════════════════ -->
    <div v-else key="new-form" class="flex flex-column gap-4">

        <!-- Cabecera de sub-vista -->
        <div class="flex align-items-center gap-3">
            <Button icon="pi pi-arrow-left" text rounded size="large"
                v-tooltip="'Volver al listado'" @click="showNew = false" />
            <div>
                <div class="text-500 text-sm mb-1">
                    <span class="cursor-pointer hover:text-primary" @click="showNew = false">Ítems</span> <!-- ← CAMBIAR entidad -->
                    <i class="pi pi-angle-right mx-1 text-xs"></i>
                    <span>Nuevo registro</span> <!-- ← CAMBIAR título -->
                </div>
                <div class="font-bold text-2xl text-900">Nuevo registro</div> <!-- ← CAMBIAR título -->
            </div>
        </div>

        <!-- Formulario principal -->
        <Card class="shadow-2">
            <template #content>
                <div class="grid">
                    <!-- Repite col-12/md:col-6 por cada campo  ← CAMBIAR campos -->
                    <div class="col-12 md:col-6">
                        <label class="block mb-1 font-medium">Nombre</label>
                        <InputText class="w-full" placeholder="Nombre" />
                    </div>
                    <div class="col-12 md:col-6">
                        <label class="block mb-1 font-medium">Categoría</label>
                        <Select :options="categoryOptions" optionLabel="label" optionValue="value"
                            class="w-full" placeholder="Seleccionar" />
                    </div>
                    <div class="col-12">
                        <label class="block mb-1 font-medium">Descripción</label>
                        <InputText class="w-full" placeholder="Descripción breve" />
                    </div>
                    <div class="col-12 md:col-6">
                        <label class="block mb-1 font-medium">Estado</label>
                        <Select :options="statusOptions" optionLabel="label" optionValue="value"
                            class="w-full" placeholder="Seleccionar" />
                    </div>
                    <div class="col-12 md:col-6">
                        <label class="block mb-1 font-medium">Fecha</label>
                        <DatePicker class="w-full" dateFormat="dd/mm/yy" showIcon />
                    </div>
                    <div class="col-12 md:col-6">
                        <label class="block mb-1 font-medium">Monto</label>
                        <InputText class="w-full" placeholder="0.00" />
                    </div>
                    <!-- ← AGREGA más campos aquí -->
                </div>
            </template>
        </Card>

        <!-- Barra de acciones fija al final -->
        <div class="surface-card border-round shadow-1 px-4 py-3 flex justify-content-between align-items-center">
            <Button label="Cancelar" icon="pi pi-times" severity="secondary" outlined @click="showNew = false" />
            <Button label="Guardar registro" icon="pi pi-save" @click="showNew = false" /> <!-- ← CAMBIAR label -->
        </div>

    </div>
    <!-- /VISTA: Nuevo registro -->

    </transition>

    <!-- ══════════════════════════════════════════════════════════════════════
         DIALOGS  (exportar, cambiar estado)
         Alternativas comentadas: Dialog modal y Drawer lateral para "Nuevo"
         ══════════════════════════════════════════════════════════════════════ -->

    <!-- Dialog: Exportar -->
    <Dialog v-model:visible="showExport" header="Exportar" modal class="w-11 md:w-30rem">
        <div class="flex flex-column gap-3">
            <p>¿En qué formato deseas exportar los <b>{{ selectedItems.length }}</b> registros seleccionados?</p>
            <div class="flex justify-content-between">
                <Button label="PDF" icon="pi pi-file-pdf" severity="danger" class="flex-grow-1 mr-2"
                    @click="comingSoon" />
                <Button label="Excel" icon="pi pi-file-excel" severity="success" class="flex-grow-1"
                    @click="comingSoon" />
            </div>
        </div>
    </Dialog>

    <!-- Dialog: Cambiar Estado -->
    <Dialog v-model:visible="showChangeStatus" header="Cambiar Estado" modal class="w-11 md:w-30rem">
        <div class="flex flex-column gap-3">
            <p>Selecciona el nuevo estado para los <b>{{ selectedItems.length }}</b> registros seleccionados:</p>
            <div class="flex flex-column gap-2">
                <Button v-for="opt in statusOptions" :key="opt.value" :label="opt.label"
                    :severity="statusSeverity[opt.value] as any" outlined class="w-full"
                    @click="comingSoon(); showChangeStatus = false" />
            </div>
        </div>
    </Dialog>

    <!-- Dialog: Nuevo  ← alternativa modal (descomentar si se prefiere) -->
    <!--
    <Dialog v-model:visible="showNew" header="Nuevo registro" modal class="w-11 md:w-40rem">
        <div class="flex flex-column gap-3">
            <div class="grid">
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Nombre</label>
                    <InputText class="w-full" placeholder="Nombre" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Categoría</label>
                    <Select :options="categoryOptions" optionLabel="label" optionValue="value" class="w-full"
                        placeholder="Seleccionar" />
                </div>
                <div class="col-12">
                    <label class="block mb-1 font-medium">Descripción</label>
                    <InputText class="w-full" placeholder="Descripción breve" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Estado</label>
                    <Select :options="statusOptions" optionLabel="label" optionValue="value" class="w-full"
                        placeholder="Seleccionar" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Fecha</label>
                    <DatePicker class="w-full" dateFormat="dd/mm/yy" showIcon />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Monto</label>
                    <InputText class="w-full" placeholder="0.00" />
                </div>
            </div>
            <div class="flex justify-content-end gap-2 mt-2">
                <Button label="Cancelar" severity="secondary" outlined @click="showNew = false" />
                <Button label="Guardar" icon="pi pi-save" @click="showNew = false" />
            </div>
        </div>
    </Dialog>
    -->

    <!-- Dialog: Editar  ← misma estructura que Nuevo, con v-model pre-cargado -->
    <Dialog v-model:visible="showEdit" header="Editar registro" modal class="w-11 md:w-40rem">
        <div class="flex flex-column gap-3">
            <div class="grid">
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Nombre</label>
                    <InputText class="w-full" placeholder="Nombre" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Categoría</label>
                    <Select :options="categoryOptions" optionLabel="label" optionValue="value" class="w-full"
                        placeholder="Seleccionar" />
                </div>
                <div class="col-12">
                    <label class="block mb-1 font-medium">Descripción</label>
                    <InputText class="w-full" placeholder="Descripción breve" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Estado</label>
                    <Select :options="statusOptions" optionLabel="label" optionValue="value" class="w-full"
                        placeholder="Seleccionar" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Fecha</label>
                    <DatePicker class="w-full" dateFormat="dd/mm/yy" showIcon />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Monto</label>
                    <InputText class="w-full" placeholder="0.00" />
                </div>
            </div>
            <div class="flex justify-content-end gap-2 mt-2">
                <Button label="Cancelar" severity="secondary" outlined @click="showEdit = false" />
                <Button label="Guardar cambios" icon="pi pi-save" @click="showEdit = false" />
            </div>
        </div>
    </Dialog>

</template>

<style scoped>
/* Fade para el indicador de selección múltiple */
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.2s;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}

/* Transición entre vista-lista y vista-formulario */
.page-slide-enter-active,
.page-slide-leave-active {
    transition: opacity 0.18s ease, transform 0.2s ease;
}

.page-slide-enter-from {
    opacity: 0;
    transform: translateX(1.5rem);
}

.page-slide-leave-to {
    opacity: 0;
    transform: translateX(-1rem);
}
</style>
