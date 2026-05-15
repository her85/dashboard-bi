<script setup lang="ts">
import { ref, computed } from 'vue';
import { useToast } from 'primevue/usetoast';
import type { Evento } from '../types/evento';
import { eventosSeed } from '../data/eventos.seed';

const toast = useToast();
const eventos = ref<Evento[]>(eventosSeed);
const showNew = ref(false);
const activeTab = ref(0);
const filterText = ref('');
const filterTipo = ref<string | null>(null);
const selectedDate = ref<Date>(new Date());

// Fecha seleccionada formateada como YYYY-MM-DD para comparar con la seed
const selectedDateStr = computed(() => {
    const d = selectedDate.value;
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
});

const tipoOptions = [
    { label: 'Peritación', value: 'Peritación' },
    { label: 'Vencimiento', value: 'Vencimiento' },
    { label: 'Reunión', value: 'Reunión' },
    { label: 'Tarea', value: 'Tarea' },
    { label: 'Pago', value: 'Pago' },
];
const estadoOptions = [
    { label: 'Pendiente', value: 'Pendiente' },
    { label: 'Confirmado', value: 'Confirmado' },
    { label: 'Completado', value: 'Completado' },
    { label: 'Cancelado', value: 'Cancelado' },
];
const estadoSeverity: Record<string, string> = {
    'Pendiente': 'warn',
    'Confirmado': 'success',
    'Completado': 'secondary',
    'Cancelado': 'danger',
};
const tipoColor: Record<string, string> = {
    'Peritación': '#6366f1',
    'Vencimiento': '#f59e0b',
    'Reunión': '#0ea5e9',
    'Tarea': '#8b5cf6',
    'Pago': '#22c55e',
};
const prioridadSeverity: Record<string, string> = {
    'Alta': 'danger',
    'Media': 'warn',
    'Baja': 'info',
};

// Eventos del día seleccionado en el calendario
const eventosDelDia = computed(() =>
    eventos.value.filter(e => e.fecha === selectedDateStr.value)
);

// Eventos filtrados para la lista principal
const filteredEventos = computed(() => {
    let list = eventos.value;
    if (activeTab.value === 1) list = list.filter(e => e.estado === 'Pendiente' || e.estado === 'Confirmado');
    else if (activeTab.value === 2) list = list.filter(e => e.prioridad === 'Alta');
    else if (activeTab.value === 3) list = list.filter(e => e.estado === 'Completado' || e.estado === 'Cancelado');
    if (filterText.value) {
        const q = filterText.value.toLowerCase();
        list = list.filter(e => e.titulo.toLowerCase().includes(q) || e.descripcion.toLowerCase().includes(q));
    }
    if (filterTipo.value) list = list.filter(e => e.tipo === filterTipo.value);
    return [...list].sort((a, b) => a.fecha.localeCompare(b.fecha));
});

const pendientesCount = computed(() => eventos.value.filter(e => e.estado === 'Pendiente').length);
const altaPrioridadCount = computed(() => eventos.value.filter(e => e.prioridad === 'Alta' && e.estado !== 'Completado').length);
const hoyCount = computed(() => {
    const hoy = new Date().toISOString().slice(0, 10);
    return eventos.value.filter(e => e.fecha === hoy).length;
});

function formatDate(str: string) {
    if (!str) return '—';
    const [y, m, d] = str.split('-');
    return `${d}/${m}/${y}`;
}
function clearFilters() {
    filterText.value = '';
    filterTipo.value = null;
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
                                <span class="text-500 font-medium mb-1 block">Total eventos</span>
                                <div class="text-900 font-bold text-3xl">{{ eventos.length }}</div>
                            </div>
                            <i class="pi pi-calendar text-blue-500 text-3xl"></i>
                        </div>
                    </template>
                </Card>
            </div>
            <div class="col-12 md:col-3">
                <Card class="h-full border-left-4 border-green-500 shadow-2">
                    <template #content>
                        <div class="flex justify-content-between align-items-center">
                            <div>
                                <span class="text-500 font-medium mb-1 block">Hoy</span>
                                <div class="text-900 font-bold text-3xl">{{ hoyCount }}</div>
                            </div>
                            <i class="pi pi-calendar-clock text-green-500 text-3xl"></i>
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
                                <div class="text-900 font-bold text-3xl">{{ pendientesCount }}</div>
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
                                <span class="text-500 font-medium mb-1 block">Alta prioridad</span>
                                <div class="text-900 font-bold text-3xl">{{ altaPrioridadCount }}</div>
                            </div>
                            <i class="pi pi-exclamation-triangle text-red-500 text-3xl"></i>
                        </div>
                    </template>
                </Card>
            </div>
        </div>

        <!-- Layout Principal: mini-calendario + agenda -->
        <div class="grid">

            <!-- Mini calendario -->
            <div class="col-12 md:col-4">
                <Card class="shadow-2 h-full">
                    <template #header>
                        <div class="px-4 pt-4 pb-2 font-bold text-lg border-bottom-1 surface-border">Calendario</div>
                    </template>
                    <template #content>
                        <DatePicker v-model="selectedDate" inline class="w-full" />

                        <!-- Eventos del día seleccionado -->
                        <div class="mt-3">
                            <div class="font-semibold mb-2 text-500 text-sm uppercase">
                                {{ formatDate(selectedDateStr) }}
                            </div>
                            <div v-if="eventosDelDia.length === 0" class="text-400 text-sm text-center py-2">
                                Sin eventos este día
                            </div>
                            <div v-for="ev in eventosDelDia" :key="ev.id"
                                class="border-round px-3 py-2 mb-2 text-sm"
                                :style="{ borderLeft: `3px solid ${tipoColor[ev.tipo]}`, background: 'var(--p-surface-100)' }">
                                <div class="font-semibold text-900 mb-1">{{ ev.titulo }}</div>
                                <div class="flex align-items-center gap-2">
                                    <span v-if="ev.horaInicio" class="text-400 text-xs">
                                        <i class="pi pi-clock mr-1"></i>{{ ev.horaInicio }}{{ ev.horaFin ? ' – ' + ev.horaFin : '' }}
                                    </span>
                                    <Tag :value="ev.estado" :severity="estadoSeverity[ev.estado]" style="font-size: 0.65rem" />
                                </div>
                            </div>
                        </div>
                    </template>
                </Card>
            </div>

            <!-- Lista de eventos (agenda) -->
            <div class="col-12 md:col-8">
                <div class="border-round shadow-2 surface-card overflow-hidden h-full">
                    <Toolbar class="border-none border-bottom-1 surface-border border-round-top">
                        <template #start>
                            <span class="font-bold text-lg">Agenda</span>
                        </template>
                        <template #end>
                            <Button label="Nuevo evento" icon="pi pi-plus" size="small" @click="showNew = true" />
                        </template>
                    </Toolbar>

                    <!-- Tabs -->
                    <Tabs v-model:value="activeTab" class="border-bottom-1 surface-border">
                        <TabList>
                            <Tab :value="0"><i class="pi pi-list mr-2"></i>Todos</Tab>
                            <Tab :value="1"><i class="pi pi-clock mr-2"></i>Activos</Tab>
                            <Tab :value="2"><i class="pi pi-exclamation-triangle mr-2"></i>Alta prioridad</Tab>
                            <Tab :value="3"><i class="pi pi-check-circle mr-2"></i>Finalizados</Tab>
                        </TabList>
                    </Tabs>

                    <!-- Filtros -->
                    <div class="flex flex-wrap gap-2 px-3 py-3 border-bottom-1 surface-border align-items-end">
                        <IconField>
                            <InputIcon class="pi pi-search" />
                            <InputText v-model="filterText" placeholder="Buscar evento..." size="small" />
                        </IconField>
                        <Select v-model="filterTipo" :options="tipoOptions" optionLabel="label" optionValue="value"
                            placeholder="Tipo" size="small" showClear style="width: 10rem" />
                        <Button icon="pi pi-filter-slash" text rounded size="small" severity="secondary"
                            v-tooltip="'Limpiar filtros'" @click="clearFilters" />
                    </div>

                    <!-- Lista -->
                    <div class="flex flex-column overflow-y-auto" style="max-height: 30rem">
                        <div v-for="ev in filteredEventos" :key="ev.id"
                            class="flex align-items-start gap-3 px-4 py-3 border-bottom-1 surface-border hover:surface-100 transition-colors transition-duration-150 cursor-pointer">

                            <!-- Indicador de tipo -->
                            <div class="flex-shrink-0 border-round flex align-items-center justify-content-center mt-1"
                                style="width: 0.4rem; height: 2.5rem; border-radius: 4px;"
                                :style="{ background: tipoColor[ev.tipo] }"></div>

                            <div class="flex-grow-1 min-w-0">
                                <div class="flex align-items-center gap-2 mb-1 flex-wrap">
                                    <span class="font-semibold text-900">{{ ev.titulo }}</span>
                                    <Tag :value="ev.tipo" severity="secondary" style="font-size: 0.65rem" />
                                    <Tag :value="ev.prioridad" :severity="prioridadSeverity[ev.prioridad]" style="font-size: 0.65rem" />
                                </div>
                                <p class="text-500 text-sm m-0 mb-1">{{ ev.descripcion }}</p>
                                <div class="flex align-items-center gap-3 text-xs text-400">
                                    <span><i class="pi pi-calendar mr-1"></i>{{ formatDate(ev.fecha) }}</span>
                                    <span v-if="ev.horaInicio"><i class="pi pi-clock mr-1"></i>{{ ev.horaInicio }}{{ ev.horaFin ? ' – ' + ev.horaFin : '' }}</span>
                                    <span><i class="pi pi-users mr-1"></i>{{ ev.participantes.join(', ') }}</span>
                                </div>
                            </div>

                            <div class="flex align-items-center gap-2 flex-shrink-0">
                                <Tag :value="ev.estado" :severity="estadoSeverity[ev.estado]" />
                                <div class="flex gap-1">
                                    <Button icon="pi pi-pencil" text rounded size="small" severity="warning"
                                        v-tooltip="'Editar'" @click="comingSoon" />
                                    <Button icon="pi pi-trash" text rounded size="small" severity="danger"
                                        v-tooltip="'Eliminar'" @click="comingSoon" />
                                </div>
                            </div>
                        </div>

                        <div v-if="filteredEventos.length === 0" class="p-6 text-center text-500">
                            <i class="pi pi-calendar text-4xl mb-3 block text-300"></i>
                            <span>No hay eventos en esta sección</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Dialog: Nuevo evento -->
    <Dialog v-model:visible="showNew" header="Nuevo evento" modal class="w-11 md:w-40rem">
        <div class="flex flex-column gap-3">
            <div class="grid">
                <div class="col-12">
                    <label class="block mb-1 font-medium">Título</label>
                    <InputText class="w-full" placeholder="Título del evento" />
                </div>
                <div class="col-12">
                    <label class="block mb-1 font-medium">Descripción</label>
                    <InputText class="w-full" placeholder="Descripción breve" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Tipo</label>
                    <Select :options="tipoOptions" optionLabel="label" optionValue="value" class="w-full" placeholder="Seleccionar" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Prioridad</label>
                    <Select :options="[{label:'Alta',value:'Alta'},{label:'Media',value:'Media'},{label:'Baja',value:'Baja'}]"
                        optionLabel="label" optionValue="value" class="w-full" placeholder="Seleccionar" />
                </div>
                <div class="col-12 md:col-4">
                    <label class="block mb-1 font-medium">Fecha</label>
                    <DatePicker class="w-full" dateFormat="dd/mm/yy" showIcon />
                </div>
                <div class="col-12 md:col-4">
                    <label class="block mb-1 font-medium">Hora inicio</label>
                    <InputText class="w-full" placeholder="09:00" />
                </div>
                <div class="col-12 md:col-4">
                    <label class="block mb-1 font-medium">Hora fin</label>
                    <InputText class="w-full" placeholder="10:00" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Estado</label>
                    <Select :options="estadoOptions" optionLabel="label" optionValue="value" class="w-full" placeholder="Seleccionar" />
                </div>
            </div>
            <div class="flex justify-content-end gap-2 mt-2">
                <Button label="Cancelar" severity="secondary" outlined @click="showNew = false" />
                <Button label="Guardar" icon="pi pi-save" @click="showNew = false" />
            </div>
        </div>
    </Dialog>
</template>
