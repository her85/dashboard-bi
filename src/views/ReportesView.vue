<script setup lang="ts">
import { ref, computed } from 'vue';
import { useToast } from 'primevue/usetoast';
import { polizasSeed } from '../data/polizas.seed';
import { siniestrosSeed } from '../data/siniestros.seed';
import { clientesSeed } from '../data/clientes.seed';

const toast = useToast();

const periodoOptions = [
    { label: 'Último mes',      value: 'mes'       },
    { label: 'Último trimestre',value: 'trimestre' },
    { label: 'Último año',      value: 'anio'      },
];
const periodo = ref('anio');

// ── KPIs ────────────────────────────────────────────────────────────────────
const totalPrimas     = computed(() => polizasSeed.reduce((a, p) => a + p.prima, 0));
const totalSiniestros = computed(() => siniestrosSeed.length);
const montoSiniestrado = computed(() => siniestrosSeed.reduce((a, s) => a + s.montoEstimado, 0));
const ratioSiniestralidad = computed(() =>
    totalPrimas.value > 0
        ? ((montoSiniestrado.value / totalPrimas.value) * 100).toFixed(1)
        : '0.0'
);
const polizasActivas  = computed(() => polizasSeed.filter(p => p.estado === 'Activa').length);
const clientesActivos = computed(() => clientesSeed.filter(c => c.estado === 'Activo').length);

function formatARS(value: number) {
    return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(value);
}

// ── Chart 1: Evolución mensual primas vs siniestros (línea) ─────────────────
const meses = ['Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic', 'Ene', 'Feb', 'Mar', 'Abr'];
const primasMensuales    = [520000, 610000, 580000, 640000, 700000, 730000, 690000, 720000, 760000, 450000];
const siniestrosMensuales = [180000, 220000, 195000, 260000, 310000, 290000, 340000, 280000, 320000, 210000];

const chartEvolucionData = computed(() => ({
    labels: meses,
    datasets: [
        {
            label: 'Primas cobradas',
            data: primasMensuales,
            borderColor: '#6366f1',
            backgroundColor: 'rgba(99,102,241,0.12)',
            tension: 0.4,
            fill: true,
            pointRadius: 4,
        },
        {
            label: 'Monto siniestrado',
            data: siniestrosMensuales,
            borderColor: '#ef4444',
            backgroundColor: 'rgba(239,68,68,0.08)',
            tension: 0.4,
            fill: true,
            pointRadius: 4,
        },
    ],
}));

const chartEvolucionOptions = {
    plugins: { legend: { position: 'bottom' } },
    scales: {
        y: {
            beginAtZero: true,
            ticks: {
                callback: (v: number) =>
                    new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0, notation: 'compact' }).format(v),
            },
        },
    },
};

// ── Chart 2: Donut coberturas ────────────────────────────────────────────────
const coberturaCounts = computed(() => {
    const map: Record<string, number> = {};
    polizasSeed.forEach(p => { map[p.cobertura] = (map[p.cobertura] ?? 0) + 1; });
    return map;
});

const chartCoberturaData = computed(() => ({
    labels: Object.keys(coberturaCounts.value),
    datasets: [{
        data: Object.values(coberturaCounts.value),
        backgroundColor: ['#6366f1', '#22c55e', '#f59e0b', '#0ea5e9'],
        hoverOffset: 6,
    }],
}));

const chartCoberturaOptions = {
    plugins: { legend: { position: 'bottom' } },
    cutout: '62%',
};

// ── Chart 3: Barras siniestros por estado ────────────────────────────────────
const chartSiniestrosData = computed(() => ({
    labels: ['Pendiente', 'Revisión', 'Finalizado'],
    datasets: [{
        label: 'Cantidad',
        data: [
            siniestrosSeed.filter(s => s.estado === 'Pendiente').length,
            siniestrosSeed.filter(s => s.estado === 'Revisión').length,
            siniestrosSeed.filter(s => s.estado === 'Finalizado').length,
        ],
        backgroundColor: ['#ef4444', '#f59e0b', '#22c55e'],
        borderRadius: 6,
    }],
}));

const chartSiniestrosOptions = {
    plugins: { legend: { display: false } },
    scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } },
};

// ── Chart 4: Barras horizontales top siniestros por monto ────────────────────
const top6 = computed(() =>
    [...siniestrosSeed].sort((a, b) => b.montoEstimado - a.montoEstimado).slice(0, 6)
);

const chartTopSiniestrosData = computed(() => ({
    labels: top6.value.map(s => s.dominio),
    datasets: [{
        label: 'Monto estimado',
        data: top6.value.map(s => s.montoEstimado),
        backgroundColor: '#6366f1',
        borderRadius: 6,
    }],
}));

const chartTopSiniestrosOptions = {
    indexAxis: 'y' as const,
    plugins: { legend: { display: false } },
    scales: {
        x: {
            beginAtZero: true,
            ticks: {
                callback: (v: number) =>
                    new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0, notation: 'compact' }).format(v),
            },
        },
    },
};

// ── Tabla resumen por cobertura ───────────────────────────────────────────────
const resumenCobertura = computed(() => {
    const map: Record<string, { cobertura: string; cantidad: number; primaTotal: number; siniestros: number }> = {};
    polizasSeed.forEach(p => {
        if (!map[p.cobertura]) map[p.cobertura] = { cobertura: p.cobertura, cantidad: 0, primaTotal: 0, siniestros: 0 };
        map[p.cobertura].cantidad++;
        map[p.cobertura].primaTotal += p.prima;
    });
    siniestrosSeed.forEach(s => {
        const pol = polizasSeed.find(p => p.dominio === s.dominio);
        if (pol && map[pol.cobertura]) map[pol.cobertura].siniestros++;
    });
    return Object.values(map).sort((a, b) => b.primaTotal - a.primaTotal);
});

function proximamente() {
    toast.add({ severity: 'info', summary: 'Próximamente', detail: 'Esta funcionalidad estará disponible próximamente.', life: 3000 });
}
</script>

<template>
    <div class="flex flex-column gap-4">

        <!-- Encabezado con selector de período -->
        <div class="flex align-items-center justify-content-between flex-wrap gap-2">
            <div>
                <h2 class="text-900 font-bold text-2xl m-0">Reportes y Estadísticas</h2>
                <span class="text-500 text-sm">Métricas consolidadas del negocio</span>
            </div>
            <div class="flex align-items-center gap-2">
                <Select v-model="periodo" :options="periodoOptions" optionLabel="label" optionValue="value"
                    size="small" style="width: 13rem" />
                <Button label="Exportar PDF" icon="pi pi-file-pdf" severity="danger" size="small" @click="proximamente" />
                <Button label="Exportar Excel" icon="pi pi-file-excel" severity="success" size="small" @click="proximamente" />
            </div>
        </div>

        <!-- KPIs -->
        <div class="grid flex-shrink-0">
            <div class="col-12 sm:col-6 xl:col-2">
                <Card class="h-full border-left-4 border-indigo-500 shadow-2">
                    <template #content>
                        <div class="flex justify-content-between align-items-start">
                            <div>
                                <span class="text-500 font-medium text-sm block mb-1">Primas cobradas</span>
                                <div class="text-900 font-bold text-xl">{{ formatARS(totalPrimas) }}</div>
                            </div>
                            <i class="pi pi-dollar text-indigo-500 text-2xl mt-1"></i>
                        </div>
                    </template>
                </Card>
            </div>
            <div class="col-12 sm:col-6 xl:col-2">
                <Card class="h-full border-left-4 border-red-500 shadow-2">
                    <template #content>
                        <div class="flex justify-content-between align-items-start">
                            <div>
                                <span class="text-500 font-medium text-sm block mb-1">Monto siniestrado</span>
                                <div class="text-900 font-bold text-xl">{{ formatARS(montoSiniestrado) }}</div>
                            </div>
                            <i class="pi pi-exclamation-triangle text-red-500 text-2xl mt-1"></i>
                        </div>
                    </template>
                </Card>
            </div>
            <div class="col-12 sm:col-6 xl:col-2">
                <Card class="h-full border-left-4 border-yellow-500 shadow-2">
                    <template #content>
                        <div class="flex justify-content-between align-items-start">
                            <div>
                                <span class="text-500 font-medium text-sm block mb-1">Siniestralidad</span>
                                <div class="text-900 font-bold text-xl">{{ ratioSiniestralidad }}%</div>
                            </div>
                            <i class="pi pi-chart-line text-yellow-500 text-2xl mt-1"></i>
                        </div>
                    </template>
                </Card>
            </div>
            <div class="col-12 sm:col-6 xl:col-2">
                <Card class="h-full border-left-4 border-orange-500 shadow-2">
                    <template #content>
                        <div class="flex justify-content-between align-items-start">
                            <div>
                                <span class="text-500 font-medium text-sm block mb-1">Siniestros</span>
                                <div class="text-900 font-bold text-xl">{{ totalSiniestros }}</div>
                            </div>
                            <i class="pi pi-car text-orange-500 text-2xl mt-1"></i>
                        </div>
                    </template>
                </Card>
            </div>
            <div class="col-12 sm:col-6 xl:col-2">
                <Card class="h-full border-left-4 border-green-500 shadow-2">
                    <template #content>
                        <div class="flex justify-content-between align-items-start">
                            <div>
                                <span class="text-500 font-medium text-sm block mb-1">Pólizas activas</span>
                                <div class="text-900 font-bold text-xl">{{ polizasActivas }}</div>
                            </div>
                            <i class="pi pi-shield text-green-500 text-2xl mt-1"></i>
                        </div>
                    </template>
                </Card>
            </div>
            <div class="col-12 sm:col-6 xl:col-2">
                <Card class="h-full border-left-4 border-blue-500 shadow-2">
                    <template #content>
                        <div class="flex justify-content-between align-items-start">
                            <div>
                                <span class="text-500 font-medium text-sm block mb-1">Clientes activos</span>
                                <div class="text-900 font-bold text-xl">{{ clientesActivos }}</div>
                            </div>
                            <i class="pi pi-users text-blue-500 text-2xl mt-1"></i>
                        </div>
                    </template>
                </Card>
            </div>
        </div>

        <!-- Gráfico evolución (ancho completo) -->
        <Card class="shadow-2">
            <template #header>
                <div class="flex align-items-center justify-content-between px-4 pt-3">
                    <span class="font-bold text-lg">Evolución mensual — Primas vs Siniestros</span>
                    <Tag value="Últimos 10 meses" severity="secondary" />
                </div>
            </template>
            <template #content>
                <Chart type="line" :data="chartEvolucionData" :options="chartEvolucionOptions" class="h-18rem" />
            </template>
        </Card>

        <!-- Fila: donut coberturas + barras siniestros por estado -->
        <div class="grid">
            <div class="col-12 md:col-5">
                <Card class="shadow-2 h-full">
                    <template #header>
                        <div class="px-4 pt-3">
                            <span class="font-bold text-lg">Distribución por cobertura</span>
                        </div>
                    </template>
                    <template #content>
                        <Chart type="doughnut" :data="chartCoberturaData" :options="chartCoberturaOptions" class="h-16rem" />
                    </template>
                </Card>
            </div>
            <div class="col-12 md:col-7">
                <Card class="shadow-2 h-full">
                    <template #header>
                        <div class="px-4 pt-3">
                            <span class="font-bold text-lg">Siniestros por estado</span>
                        </div>
                    </template>
                    <template #content>
                        <Chart type="bar" :data="chartSiniestrosData" :options="chartSiniestrosOptions" class="h-16rem" />
                    </template>
                </Card>
            </div>
        </div>

        <!-- Fila: top siniestros + tabla resumen cobertura -->
        <div class="grid">
            <div class="col-12 md:col-6">
                <Card class="shadow-2 h-full">
                    <template #header>
                        <div class="px-4 pt-3">
                            <span class="font-bold text-lg">Top 6 siniestros por monto</span>
                        </div>
                    </template>
                    <template #content>
                        <Chart type="bar" :data="chartTopSiniestrosData" :options="chartTopSiniestrosOptions" class="h-18rem" />
                    </template>
                </Card>
            </div>
            <div class="col-12 md:col-6">
                <Card class="shadow-2 h-full">
                    <template #header>
                        <div class="flex align-items-center justify-content-between px-4 pt-3">
                            <span class="font-bold text-lg">Resumen por cobertura</span>
                            <Button label="CSV" icon="pi pi-download" text size="small" @click="proximamente" />
                        </div>
                    </template>
                    <template #content>
                        <DataTable :value="resumenCobertura" class="w-full" size="small">
                            <Column field="cobertura" header="Cobertura" class="font-semibold"></Column>
                            <Column field="cantidad" header="Pólizas" style="width: 6rem; text-align: center"></Column>
                            <Column field="siniestros" header="Siniestros" style="width: 7rem">
                                <template #body="{ data }">
                                    <Badge :value="data.siniestros"
                                        :severity="data.siniestros > 2 ? 'danger' : data.siniestros > 0 ? 'warning' : 'success'" />
                                </template>
                            </Column>
                            <Column header="Prima total" style="width: 10rem">
                                <template #body="{ data }">
                                    <span class="font-semibold text-primary">{{ formatARS(data.primaTotal) }}</span>
                                </template>
                            </Column>
                            <Column header="% del total" style="width: 7rem">
                                <template #body="{ data }">
                                    {{ ((data.primaTotal / totalPrimas) * 100).toFixed(1) }}%
                                </template>
                            </Column>
                        </DataTable>
                    </template>
                </Card>
            </div>
        </div>

        <!-- Siniestros pendientes críticos -->
        <Card class="shadow-2">
            <template #header>
                <div class="flex align-items-center justify-content-between px-4 pt-3">
                    <span class="font-bold text-lg">Siniestros pendientes — Prioridad Alta</span>
                    <Tag :value="`${siniestrosSeed.filter(s => s.estado === 'Pendiente' && s.prioridad === 'Alta').length} casos`" severity="danger" />
                </div>
            </template>
            <template #content>
                <DataTable
                    :value="siniestrosSeed.filter(s => s.estado === 'Pendiente' && s.prioridad === 'Alta')"
                    class="w-full" size="small">
                    <Column field="dominio" header="Dominio" class="font-bold"></Column>
                    <Column field="asegurado" header="Asegurado"></Column>
                    <Column field="vehiculo" header="Vehículo"></Column>
                    <Column field="fecha" header="Fecha" style="width: 8rem"></Column>
                    <Column header="Monto estimado">
                        <template #body="{ data }">
                            <span class="font-semibold text-red-600">{{ formatARS(data.montoEstimado) }}</span>
                        </template>
                    </Column>
                    <Column header="Estado" style="width: 8rem">
                        <template #body>
                            <Tag value="Pendiente" severity="danger" />
                        </template>
                    </Column>
                    <Column header="Prioridad" style="width: 7rem">
                        <template #body>
                            <Tag value="Alta" severity="danger" />
                        </template>
                    </Column>
                </DataTable>
            </template>
        </Card>

    </div>
</template>
