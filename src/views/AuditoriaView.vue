<script setup lang="ts">
import { ref, computed } from 'vue';
import type { LogAuditoria } from '../types/auditoria';
import { auditoriaSeed } from '../data/auditoria.seed';

const logs = ref<LogAuditoria[]>(auditoriaSeed);
const filterText = ref('');
const filterAccion = ref<string | null>(null);
const filterResultado = ref<string | null>(null);

const accionOptions = [
    { label: 'Crear', value: 'CREAR' },
    { label: 'Actualizar', value: 'ACTUALIZAR' },
    { label: 'Eliminar', value: 'ELIMINAR' },
    { label: 'Exportar', value: 'EXPORTAR' },
    { label: 'Generar', value: 'GENERAR' },
    { label: 'Alerta (sistema)', value: 'ALERTA' },
    { label: 'Renovar', value: 'RENOVAR' },
];
const resultadoOptions = [
    { label: 'Exitoso', value: 'Exitoso' },
    { label: 'Error', value: 'Error' },
    { label: 'Advertencia', value: 'Advertencia' },
];
const resultadoSeverity: Record<string, string> = {
    'Exitoso': 'success',
    'Error': 'danger',
    'Advertencia': 'warn',
};
const accionSeverity: Record<string, string> = {
    'CREAR': 'success',
    'ACTUALIZAR': 'info',
    'ELIMINAR': 'danger',
    'EXPORTAR': 'secondary',
    'GENERAR': 'secondary',
    'ALERTA': 'warn',
    'RENOVAR': 'contrast',
};

const filteredLogs = computed(() => {
    let list = logs.value;
    if (filterText.value) {
        const q = filterText.value.toLowerCase();
        list = list.filter(l => l.usuario.toLowerCase().includes(q) || l.descripcion.toLowerCase().includes(q) || l.entidad.toLowerCase().includes(q));
    }
    if (filterAccion.value) list = list.filter(l => l.accion === filterAccion.value);
    if (filterResultado.value) list = list.filter(l => l.resultado === filterResultado.value);
    return list;
});

const totalHoy = computed(() => {
    const hoy = new Date().toISOString().slice(0, 10);
    return logs.value.filter(l => l.fecha.startsWith(hoy)).length;
});
const totalErrores = computed(() => logs.value.filter(l => l.resultado === 'Error').length);
const totalUsuariosActivos = computed(() => new Set(logs.value.map(l => l.usuario)).size);

function formatDateTime(str: string) {
    if (!str) return '—';
    const dt = new Date(str);
    return dt.toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric' })
        + ' ' + dt.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}
function clearFilters() {
    filterText.value = '';
    filterAccion.value = null;
    filterResultado.value = null;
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
                                <div class="text-900 font-bold text-3xl">{{ logs.length }}</div>
                            </div>
                            <i class="pi pi-list text-blue-500 text-3xl"></i>
                        </div>
                    </template>
                </Card>
            </div>
            <div class="col-12 md:col-3">
                <Card class="h-full border-left-4 border-green-500 shadow-2">
                    <template #content>
                        <div class="flex justify-content-between align-items-center">
                            <div>
                                <span class="text-500 font-medium mb-1 block">Eventos hoy</span>
                                <div class="text-900 font-bold text-3xl">{{ totalHoy }}</div>
                            </div>
                            <i class="pi pi-calendar-clock text-green-500 text-3xl"></i>
                        </div>
                    </template>
                </Card>
            </div>
            <div class="col-12 md:col-3">
                <Card class="h-full border-left-4 border-red-500 shadow-2">
                    <template #content>
                        <div class="flex justify-content-between align-items-center">
                            <div>
                                <span class="text-500 font-medium mb-1 block">Errores</span>
                                <div class="text-900 font-bold text-3xl">{{ totalErrores }}</div>
                            </div>
                            <i class="pi pi-times-circle text-red-500 text-3xl"></i>
                        </div>
                    </template>
                </Card>
            </div>
            <div class="col-12 md:col-3">
                <Card class="h-full border-left-4 border-indigo-500 shadow-2">
                    <template #content>
                        <div class="flex justify-content-between align-items-center">
                            <div>
                                <span class="text-500 font-medium mb-1 block">Usuarios registrados</span>
                                <div class="text-900 font-bold text-3xl">{{ totalUsuariosActivos }}</div>
                            </div>
                            <i class="pi pi-users text-indigo-500 text-3xl"></i>
                        </div>
                    </template>
                </Card>
            </div>
        </div>

        <!-- Tabla de logs -->
        <div class="border-round shadow-2 surface-card overflow-hidden">
            <Toolbar class="border-none border-bottom-1 surface-border border-round-top">
                <template #start>
                    <span class="font-bold text-lg">Registro de Auditoría</span>
                </template>
                <template #end>
                    <div class="flex gap-2 align-items-center">
                        <i class="pi pi-lock text-500 text-sm"></i>
                        <span class="text-500 text-sm">Solo lectura</span>
                    </div>
                </template>
            </Toolbar>

            <div class="flex flex-wrap gap-2 px-3 py-3 border-bottom-1 surface-border align-items-end">
                <IconField>
                    <InputIcon class="pi pi-search" />
                    <InputText v-model="filterText" placeholder="Usuario, entidad, descripción..." size="small" />
                </IconField>
                <Select v-model="filterAccion" :options="accionOptions" optionLabel="label" optionValue="value"
                    placeholder="Acción" size="small" showClear style="width: 11rem" />
                <Select v-model="filterResultado" :options="resultadoOptions" optionLabel="label" optionValue="value"
                    placeholder="Resultado" size="small" showClear style="width: 10rem" />
                <Button icon="pi pi-filter-slash" text rounded size="small" severity="secondary"
                    v-tooltip="'Limpiar filtros'" @click="clearFilters" />
            </div>

            <DataTable :value="filteredLogs" dataKey="id" class="w-full"
                paginator :rows="15" :rowsPerPageOptions="[10, 15, 30]"
                paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown"
                :sortField="'fecha'" :sortOrder="-1">
                <Column field="fecha" header="Fecha / Hora" sortable style="width: 13rem">
                    <template #body="{ data }">
                        <span class="font-mono text-sm">{{ formatDateTime(data.fecha) }}</span>
                    </template>
                </Column>
                <Column field="usuario" header="Usuario" sortable style="width: 14rem">
                    <template #body="{ data }">
                        <span class="text-sm">{{ data.usuario }}</span>
                    </template>
                </Column>
                <Column field="accion" header="Acción" sortable style="width: 8rem">
                    <template #body="{ data }">
                        <Tag :value="data.accion" :severity="accionSeverity[data.accion]" style="font-size: 0.7rem" />
                    </template>
                </Column>
                <Column field="entidad" header="Entidad" sortable style="width: 8rem">
                    <template #body="{ data }">
                        <span class="text-sm font-medium">{{ data.entidad }}</span>
                    </template>
                </Column>
                <Column field="entidadId" header="ID" style="width: 10rem">
                    <template #body="{ data }">
                        <span class="font-mono text-xs text-primary">{{ data.entidadId }}</span>
                    </template>
                </Column>
                <Column field="descripcion" header="Descripción">
                    <template #body="{ data }">
                        <span class="text-sm text-600">{{ data.descripcion }}</span>
                    </template>
                </Column>
                <Column field="ip" header="IP" style="width: 8rem">
                    <template #body="{ data }">
                        <span class="font-mono text-xs text-400">{{ data.ip }}</span>
                    </template>
                </Column>
                <Column field="resultado" header="Resultado" sortable style="width: 8rem">
                    <template #body="{ data }">
                        <Tag :value="data.resultado" :severity="resultadoSeverity[data.resultado]" />
                    </template>
                </Column>
            </DataTable>
        </div>
    </div>
</template>
