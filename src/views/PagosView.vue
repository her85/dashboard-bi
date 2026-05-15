<script setup lang="ts">
import { ref, computed } from 'vue';
import { useToast } from 'primevue/usetoast';
import type { Pago } from '../types/pago';
import { pagosSeed } from '../data/pagos.seed';

const toast = useToast();
const pagos = ref<Pago[]>(pagosSeed);
const selectedPagos = ref<Pago[]>([]);
const showNew = ref(false);
const showDetail = ref(false);
const activeTab = ref(0);
const filterText = ref('');
const filterMetodo = ref<string | null>(null);
const pagoDetalle = ref<Pago | null>(null);

const metodosOptions = [
    { label: 'Transferencia', value: 'Transferencia' },
    { label: 'Efectivo', value: 'Efectivo' },
    { label: 'Débito', value: 'Débito' },
    { label: 'Tarjeta', value: 'Tarjeta' },
];

const estadoSeverity: Record<string, string> = {
    'Pagado': 'success',
    'Pendiente': 'warn',
    'Vencido': 'danger',
    'Anulado': 'secondary',
};

const filteredPagos = computed(() => {
    let list = pagos.value;
    if (activeTab.value === 1) list = list.filter(p => p.estado === 'Pendiente');
    else if (activeTab.value === 2) list = list.filter(p => p.estado === 'Vencido');
    else if (activeTab.value === 3) list = list.filter(p => p.estado === 'Pagado');
    else if (activeTab.value === 4) list = list.filter(p => p.estado === 'Anulado');
    if (filterText.value) {
        const q = filterText.value.toLowerCase();
        list = list.filter(p => p.clienteNombre.toLowerCase().includes(q) || p.polizaNumero.toLowerCase().includes(q) || p.concepto.toLowerCase().includes(q));
    }
    if (filterMetodo.value) list = list.filter(p => p.metodoPago === filterMetodo.value);
    return list;
});

const totalCobrado = computed(() => pagos.value.filter(p => p.estado === 'Pagado').reduce((s, p) => s + p.monto, 0));
const totalPendiente = computed(() => pagos.value.filter(p => p.estado === 'Pendiente').reduce((s, p) => s + p.monto, 0));
const totalVencido = computed(() => pagos.value.filter(p => p.estado === 'Vencido').reduce((s, p) => s + p.monto, 0));
const tasaCobranza = computed(() => {
    const total = pagos.value.filter(p => p.estado !== 'Anulado').length;
    if (!total) return 0;
    return Math.round((pagos.value.filter(p => p.estado === 'Pagado').length / total) * 100);
});

function formatCurrency(v: number) {
    return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(v);
}
function formatDate(str?: string) {
    if (!str) return '—';
    const [y, m, d] = str.split('-');
    return `${d}/${m}/${y}`;
}
function openDetail(pago: Pago) {
    pagoDetalle.value = pago;
    showDetail.value = true;
}
function clearFilters() {
    filterText.value = '';
    filterMetodo.value = null;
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
                <Card class="h-full border-left-4 border-green-500 shadow-2">
                    <template #content>
                        <div class="flex justify-content-between align-items-center">
                            <div>
                                <span class="text-500 font-medium mb-1 block">Cobrado</span>
                                <div class="text-900 font-bold text-2xl">{{ formatCurrency(totalCobrado) }}</div>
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
                                <span class="text-500 font-medium mb-1 block">Pendiente</span>
                                <div class="text-900 font-bold text-2xl">{{ formatCurrency(totalPendiente) }}</div>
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
                                <span class="text-500 font-medium mb-1 block">Vencido</span>
                                <div class="text-900 font-bold text-2xl">{{ formatCurrency(totalVencido) }}</div>
                            </div>
                            <i class="pi pi-exclamation-circle text-red-500 text-3xl"></i>
                        </div>
                    </template>
                </Card>
            </div>
            <div class="col-12 md:col-3">
                <Card class="h-full border-left-4 border-blue-500 shadow-2">
                    <template #content>
                        <div class="flex justify-content-between align-items-center">
                            <div>
                                <span class="text-500 font-medium mb-1 block">Tasa de cobranza</span>
                                <div class="font-bold text-3xl" :class="tasaCobranza >= 80 ? 'text-green-600' : 'text-orange-500'">
                                    {{ tasaCobranza }}%
                                </div>
                            </div>
                            <i class="pi pi-chart-line text-blue-500 text-3xl"></i>
                        </div>
                    </template>
                </Card>
            </div>
        </div>

        <!-- Tabs -->
        <Tabs v-model:value="activeTab" class="surface-card border-round shadow-1">
            <TabList>
                <Tab :value="0"><i class="pi pi-list mr-2"></i>Todos</Tab>
                <Tab :value="1"><i class="pi pi-clock mr-2"></i>Pendientes</Tab>
                <Tab :value="2"><i class="pi pi-exclamation-circle mr-2"></i>Vencidos</Tab>
                <Tab :value="3"><i class="pi pi-check-circle mr-2"></i>Pagados</Tab>
                <Tab :value="4"><i class="pi pi-ban mr-2"></i>Anulados</Tab>
            </TabList>
        </Tabs>

        <!-- Tabla -->
        <div class="border-round shadow-2 surface-card overflow-hidden">
            <Toolbar class="border-none border-bottom-1 surface-border border-round-top">
                <template #start>
                    <span class="font-bold text-lg">Cobranzas</span>
                </template>
                <template #end>
                    <div class="flex gap-2">
                        <Button label="Registrar pago" icon="pi pi-plus" size="small" @click="showNew = true" />
                        <Button label="Exportar" icon="pi pi-file-export" size="small" severity="success"
                            :disabled="selectedPagos.length === 0" @click="comingSoon" />
                    </div>
                </template>
            </Toolbar>

            <!-- Filtros -->
            <div class="flex flex-wrap gap-2 px-3 py-3 border-bottom-1 surface-border align-items-end">
                <IconField>
                    <InputIcon class="pi pi-search" />
                    <InputText v-model="filterText" placeholder="Cliente, póliza, concepto..." size="small" />
                </IconField>
                <Select v-model="filterMetodo" :options="metodosOptions" optionLabel="label" optionValue="value"
                    placeholder="Método de pago" size="small" showClear style="width: 12rem" />
                <Button icon="pi pi-filter-slash" text rounded size="small" severity="secondary"
                    v-tooltip="'Limpiar filtros'" @click="clearFilters" />
            </div>

            <DataTable v-model:selection="selectedPagos" :value="filteredPagos" dataKey="id" class="w-full"
                paginator :rows="10" :rowsPerPageOptions="[5, 10, 25]"
                paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown">
                <Column selectionMode="multiple" headerStyle="width: 3rem"></Column>
                <Column field="polizaNumero" header="Póliza" sortable style="width: 9rem">
                    <template #body="{ data }">
                        <span class="font-mono text-sm text-primary font-semibold">{{ data.polizaNumero }}</span>
                    </template>
                </Column>
                <Column field="clienteNombre" header="Cliente" sortable></Column>
                <Column field="concepto" header="Concepto" sortable></Column>
                <Column header="Cuota" style="width: 6rem">
                    <template #body="{ data }">
                        <span class="text-sm">{{ data.cuotaNumero }}/{{ data.cuotaTotal }}</span>
                    </template>
                </Column>
                <Column field="monto" header="Monto" sortable style="width: 9rem">
                    <template #body="{ data }">
                        <span class="font-semibold">{{ formatCurrency(data.monto) }}</span>
                    </template>
                </Column>
                <Column field="fechaVencimiento" header="Vencimiento" sortable style="width: 9rem">
                    <template #body="{ data }">
                        <span :class="data.estado === 'Vencido' ? 'text-red-500 font-semibold' : ''">
                            {{ formatDate(data.fechaVencimiento) }}
                        </span>
                    </template>
                </Column>
                <Column field="fechaPago" header="F. Pago" style="width: 8rem">
                    <template #body="{ data }">{{ formatDate(data.fechaPago) }}</template>
                </Column>
                <Column field="metodoPago" header="Método" style="width: 9rem">
                    <template #body="{ data }">
                        <span class="text-sm">{{ data.metodoPago ?? '—' }}</span>
                    </template>
                </Column>
                <Column field="estado" header="Estado" sortable style="width: 8rem">
                    <template #body="{ data }">
                        <Tag :value="data.estado" :severity="estadoSeverity[data.estado]" />
                    </template>
                </Column>
                <Column header="Acciones" style="width: 7rem">
                    <template #body="{ data }">
                        <div class="flex gap-1">
                            <Button icon="pi pi-eye" text rounded size="small" severity="info"
                                v-tooltip="'Ver detalle'" @click="openDetail(data)" />
                            <Button icon="pi pi-pencil" text rounded size="small" severity="warning"
                                v-tooltip="'Editar'" @click="comingSoon" />
                        </div>
                    </template>
                </Column>
            </DataTable>
        </div>
    </div>

    <!-- Dialog: Registrar Pago -->
    <Dialog v-model:visible="showNew" header="Registrar pago" modal class="w-11 md:w-40rem">
        <div class="flex flex-column gap-3">
            <div class="grid">
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Número de póliza</label>
                    <InputText class="w-full" placeholder="POL-2024-..." />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Cliente</label>
                    <InputText class="w-full" placeholder="Apellido, Nombre" />
                </div>
                <div class="col-12">
                    <label class="block mb-1 font-medium">Concepto</label>
                    <InputText class="w-full" placeholder="Ej: Auto — cuota mensual" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Monto</label>
                    <InputText class="w-full" placeholder="0.00" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Método de pago</label>
                    <Select :options="metodosOptions" optionLabel="label" optionValue="value" class="w-full" placeholder="Seleccionar" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Fecha de pago</label>
                    <DatePicker class="w-full" dateFormat="dd/mm/yy" showIcon />
                </div>
            </div>
            <div class="flex justify-content-end gap-2 mt-2">
                <Button label="Cancelar" severity="secondary" outlined @click="showNew = false" />
                <Button label="Registrar" icon="pi pi-save" @click="showNew = false" />
            </div>
        </div>
    </Dialog>

    <!-- Dialog: Detalle de pago -->
    <Dialog v-model:visible="showDetail" header="Detalle de pago" modal class="w-11 md:w-30rem">
        <div v-if="pagoDetalle" class="flex flex-column gap-3">
            <div class="flex justify-content-between border-bottom-1 surface-border pb-2">
                <span class="text-500">Póliza</span>
                <span class="font-semibold text-primary">{{ pagoDetalle.polizaNumero }}</span>
            </div>
            <div class="flex justify-content-between border-bottom-1 surface-border pb-2">
                <span class="text-500">Cliente</span>
                <span class="font-semibold">{{ pagoDetalle.clienteNombre }}</span>
            </div>
            <div class="flex justify-content-between border-bottom-1 surface-border pb-2">
                <span class="text-500">Concepto</span>
                <span>{{ pagoDetalle.concepto }}</span>
            </div>
            <div class="flex justify-content-between border-bottom-1 surface-border pb-2">
                <span class="text-500">Cuota</span>
                <span>{{ pagoDetalle.cuotaNumero }} / {{ pagoDetalle.cuotaTotal }}</span>
            </div>
            <div class="flex justify-content-between border-bottom-1 surface-border pb-2">
                <span class="text-500">Monto</span>
                <span class="font-bold text-xl">{{ formatCurrency(pagoDetalle.monto) }}</span>
            </div>
            <div class="flex justify-content-between border-bottom-1 surface-border pb-2">
                <span class="text-500">Vencimiento</span>
                <span>{{ formatDate(pagoDetalle.fechaVencimiento) }}</span>
            </div>
            <div class="flex justify-content-between border-bottom-1 surface-border pb-2">
                <span class="text-500">Fecha de pago</span>
                <span>{{ formatDate(pagoDetalle.fechaPago) }}</span>
            </div>
            <div class="flex justify-content-between">
                <span class="text-500">Estado</span>
                <Tag :value="pagoDetalle.estado" :severity="estadoSeverity[pagoDetalle.estado]" />
            </div>
        </div>
        <template #footer>
            <Button label="Cerrar" severity="secondary" outlined @click="showDetail = false" />
        </template>
    </Dialog>
</template>
