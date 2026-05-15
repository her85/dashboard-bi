<script setup lang="ts">
import { computed } from 'vue';
import { siniestrosSeed } from '../data/siniestros.seed';

const total = computed(() => siniestrosSeed.length);
const pendientes = computed(() => siniestrosSeed.filter(s => s.estado === 'Pendiente').length);
const enRevision = computed(() => siniestrosSeed.filter(s => s.estado === 'Revisión').length);
const montoTotal = computed(() =>
    siniestrosSeed.reduce((acc, s) => acc + s.montoEstimado, 0)
);

const recientes = computed(() => siniestrosSeed.slice(0, 5));

function formatARS(value: number) {
    return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' }).format(value);
}

const actividadReciente = [
    { icon: 'pi pi-check-circle', color: 'text-green-500', texto: 'Siniestro GH-789-AB finalizado', tiempo: 'Hace 10 min' },
    { icon: 'pi pi-sync',         color: 'text-yellow-500', texto: 'Peritación asignada — KL-321-MN', tiempo: 'Hace 32 min' },
    { icon: 'pi pi-exclamation-circle', color: 'text-red-500', texto: 'Caso WX-111-YZ marcado urgente', tiempo: 'Hace 1 h' },
    { icon: 'pi pi-file-plus',    color: 'text-blue-500', texto: 'Nuevo siniestro ingresado AF-123-ZZ', tiempo: 'Hace 2 h' },
    { icon: 'pi pi-user',         color: 'text-purple-500', texto: 'Asegurado Sánchez, Valeria actualizado', tiempo: 'Hace 3 h' },
];

// --- Charts ---
// Donut: distribución por estado
const chartEstadoData = computed(() => ({
    labels: ['Pendiente', 'Revisión', 'Finalizado'],
    datasets: [{
        data: [
            siniestrosSeed.filter(s => s.estado === 'Pendiente').length,
            siniestrosSeed.filter(s => s.estado === 'Revisión').length,
            siniestrosSeed.filter(s => s.estado === 'Finalizado').length,
        ],
        backgroundColor: ['#ef4444', '#eab308', '#22c55e'],
        hoverOffset: 6,
    }],
}));

const chartEstadoOptions = {
    plugins: { legend: { position: 'bottom' } },
    cutout: '65%',
};

// Barras: distribución por prioridad
const chartPrioridadData = computed(() => ({
    labels: ['Alta', 'Media', 'Baja'],
    datasets: [{
        label: 'Siniestros',
        data: [
            siniestrosSeed.filter(s => s.prioridad === 'Alta').length,
            siniestrosSeed.filter(s => s.prioridad === 'Media').length,
            siniestrosSeed.filter(s => s.prioridad === 'Baja').length,
        ],
        backgroundColor: ['#ef4444', '#eab308', '#22c55e'],
        borderRadius: 6,
    }],
}));

const chartPrioridadOptions = {
    plugins: { legend: { display: false } },
    scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } },
};

// Barras horizontales: top 6 por monto estimado
const top6 = computed(() =>
    [...siniestrosSeed].sort((a, b) => b.montoEstimado - a.montoEstimado).slice(0, 6)
);

const chartMontoData = computed(() => ({
    labels: top6.value.map(s => s.dominio),
    datasets: [{
        label: 'Monto estimado (ARS)',
        data: top6.value.map(s => s.montoEstimado),
        backgroundColor: '#6366f1',
        borderRadius: 6,
    }],
}));

const chartMontoOptions = {
    indexAxis: 'y' as const,
    plugins: { legend: { display: false } },
    scales: { x: { beginAtZero: true } },
};
</script>

<template>
    <div class="flex flex-column gap-4 h-full">

        <!-- KPIs -->
        <div class="grid flex-shrink-0">
            <div class="col-12 sm:col-6 xl:col-3">
                <Card class="border-left-4 border-blue-500 shadow-2 h-full">
                    <template #content>
                        <div class="flex justify-content-between align-items-center">
                            <div>
                                <span class="text-500 font-medium block mb-1">Total Siniestros</span>
                                <div class="text-900 font-bold text-3xl">{{ total }}</div>
                            </div>
                            <div class="bg-blue-100 border-round p-3">
                                <i class="pi pi-list text-blue-500 text-2xl"></i>
                            </div>
                        </div>
                    </template>
                </Card>
            </div>
            <div class="col-12 sm:col-6 xl:col-3">
                <Card class="border-left-4 border-red-500 shadow-2 h-full">
                    <template #content>
                        <div class="flex justify-content-between align-items-center">
                            <div>
                                <span class="text-500 font-medium block mb-1">Pendientes</span>
                                <div class="text-900 font-bold text-3xl">{{ pendientes }}</div>
                            </div>
                            <div class="bg-red-100 border-round p-3">
                                <i class="pi pi-clock text-red-500 text-2xl"></i>
                            </div>
                        </div>
                    </template>
                </Card>
            </div>
            <div class="col-12 sm:col-6 xl:col-3">
                <Card class="border-left-4 border-yellow-500 shadow-2 h-full">
                    <template #content>
                        <div class="flex justify-content-between align-items-center">
                            <div>
                                <span class="text-500 font-medium block mb-1">En Revisión</span>
                                <div class="text-900 font-bold text-3xl">{{ enRevision }}</div>
                            </div>
                            <div class="bg-yellow-100 border-round p-3">
                                <i class="pi pi-sync text-yellow-500 text-2xl"></i>
                            </div>
                        </div>
                    </template>
                </Card>
            </div>
            <div class="col-12 sm:col-6 xl:col-3">
                <Card class="border-left-4 border-green-500 shadow-2 h-full">
                    <template #content>
                        <div class="flex justify-content-between align-items-center">
                            <div>
                                <span class="text-500 font-medium block mb-1">Monto Total</span>
                                <div class="text-900 font-bold text-xl">{{ formatARS(montoTotal) }}</div>
                            </div>
                            <div class="bg-green-100 border-round p-3">
                                <i class="pi pi-dollar text-green-500 text-2xl"></i>
                            </div>
                        </div>
                    </template>
                </Card>
            </div>
        </div>

        <!-- Charts -->
        <div class="grid">
            <div class="col-12 md:col-4">
                <Card class="shadow-2 h-full">
                    <template #header>
                        <div class="px-4 pt-4">
                            <span class="font-bold text-lg">Estado de Siniestros</span>
                        </div>
                    </template>
                    <template #content>
                        <Chart type="doughnut" :data="chartEstadoData" :options="chartEstadoOptions" class="w-full" style="max-height:220px" />
                    </template>
                </Card>
            </div>
            <div class="col-12 md:col-4">
                <Card class="shadow-2 h-full">
                    <template #header>
                        <div class="px-4 pt-4">
                            <span class="font-bold text-lg">Siniestros por Prioridad</span>
                        </div>
                    </template>
                    <template #content>
                        <Chart type="bar" :data="chartPrioridadData" :options="chartPrioridadOptions" class="w-full" style="max-height:220px" />
                    </template>
                </Card>
            </div>
            <div class="col-12 md:col-4">
                <Card class="shadow-2 h-full">
                    <template #header>
                        <div class="px-4 pt-4">
                            <span class="font-bold text-lg">Top 6 por Monto</span>
                        </div>
                    </template>
                    <template #content>
                        <Chart type="bar" :data="chartMontoData" :options="chartMontoOptions" class="w-full" style="max-height:220px" />
                    </template>
                </Card>
            </div>
        </div>

        <!-- Tabla recientes + Actividad -->
        <div class="grid flex-grow-1">
            <div class="col-12 lg:col-8">
                <Card class="h-full shadow-2">
                    <template #header>
                        <div class="flex justify-content-between align-items-center px-4 pt-4">
                            <span class="font-bold text-lg">Siniestros Recientes</span>
                            <RouterLink to="/siniestros" class="text-primary text-sm no-underline hover:underline">
                                Ver todos →
                            </RouterLink>
                        </div>
                    </template>
                    <template #content>
                        <DataTable :value="recientes" dataKey="id" class="p-datatable-sm">
                            <Column field="dominio" header="Dominio" class="font-bold"></Column>
                            <Column field="asegurado" header="Asegurado"></Column>
                            <Column field="montoEstimado" header="Monto">
                                <template #body="{ data }">
                                    {{ formatARS(data.montoEstimado) }}
                                </template>
                            </Column>
                            <Column field="prioridad" header="Prioridad">
                                <template #body="{ data }">
                                    <Tag
                                        :value="data.prioridad"
                                        :severity="data.prioridad === 'Alta' ? 'danger' : data.prioridad === 'Media' ? 'warning' : 'success'"
                                    />
                                </template>
                            </Column>
                            <Column field="estado" header="Estado">
                                <template #body="{ data }">
                                    <Tag
                                        :value="data.estado"
                                        :severity="data.estado === 'Pendiente' ? 'danger' : data.estado === 'Revisión' ? 'info' : 'success'"
                                    />
                                </template>
                            </Column>
                        </DataTable>
                    </template>
                </Card>
            </div>

            <div class="col-12 lg:col-4">
                <Card class="h-full shadow-2">
                    <template #header>
                        <div class="px-4 pt-4">
                            <span class="font-bold text-lg">Actividad Reciente</span>
                        </div>
                    </template>
                    <template #content>
                        <ul class="list-none p-0 m-0 flex flex-column gap-3">
                            <li
                                v-for="(act, i) in actividadReciente"
                                :key="i"
                                class="flex align-items-start gap-3 pb-3"
                                :class="i < actividadReciente.length - 1 ? 'border-bottom-1 surface-border' : ''"
                            >
                                <i :class="[act.icon, act.color]" class="text-xl mt-1 flex-shrink-0"></i>
                                <div>
                                    <div class="text-900 text-sm font-medium">{{ act.texto }}</div>
                                    <div class="text-500 text-xs mt-1">{{ act.tiempo }}</div>
                                </div>
                            </li>
                        </ul>
                    </template>
                </Card>
            </div>
        </div>

    </div>
</template>
