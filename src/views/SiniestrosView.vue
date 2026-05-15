<script setup lang="ts">
import { ref, computed } from "vue";
import { useToast } from 'primevue/usetoast';
import type { Siniestro } from "../types/siniestro";
import { siniestrosSeed } from "../data/siniestros.seed";

const toast = useToast();

const selectedSiniestros = ref<Siniestro[]>([]);
const showExport = ref(false);
const showNuevo = ref(false);
const showCambioEstado = ref(false);
const activeTab = ref(0);

const siniestros = ref<Siniestro[]>(siniestrosSeed);

// Filtros
const filtroTexto = ref('');
const filtroDominio = ref('');
const filtroEstado = ref<string | null>(null);
const filtroPrioridad = ref<string | null>(null);
const filtroFechaDesde = ref<Date | null>(null);
const filtroFechaHasta = ref<Date | null>(null);

const estadoOptions = [
  { label: 'Pendiente', value: 'Pendiente' },
  { label: 'Revisión', value: 'Revisión' },
  { label: 'Finalizado', value: 'Finalizado' },
];

const prioridadOptions = [
  { label: 'Alta', value: 'Alta' },
  { label: 'Media', value: 'Media' },
  { label: 'Baja', value: 'Baja' },
];

const estadoSeverity: Record<string, string> = {
  'Pendiente': 'danger',
  'Revisión': 'warning',
  'Finalizado': 'success',
};

const prioridadSeverity: Record<string, string> = {
  'Alta': 'danger',
  'Media': 'warning',
  'Baja': 'success',
};

function parseDate(str: string): Date {
  const [y, m, d] = str.split('-').map(Number);
  return new Date(y, m - 1, d);
}

const siniestrosFiltrados = computed(() => {
  let list = siniestros.value;

  if (activeTab.value === 1) list = list.filter(s => s.estado === 'Pendiente');
  else if (activeTab.value === 2) list = list.filter(s => s.estado === 'Finalizado');

  if (filtroTexto.value) {
    const q = filtroTexto.value.toLowerCase();
    list = list.filter(s =>
      s.asegurado.toLowerCase().includes(q) ||
      s.dominio.toLowerCase().includes(q) ||
      s.vehiculo.toLowerCase().includes(q) ||
      s.id.toLowerCase().includes(q)
    );
  }
  if (filtroDominio.value) {
    list = list.filter(s => s.dominio.toLowerCase().includes(filtroDominio.value.toLowerCase()));
  }
  if (filtroEstado.value) {
    list = list.filter(s => s.estado === filtroEstado.value);
  }
  if (filtroPrioridad.value) {
    list = list.filter(s => s.prioridad === filtroPrioridad.value);
  }
  if (filtroFechaDesde.value) {
    list = list.filter(s => parseDate(s.fecha) >= filtroFechaDesde.value!);
  }
  if (filtroFechaHasta.value) {
    list = list.filter(s => parseDate(s.fecha) <= filtroFechaHasta.value!);
  }

  return list;
});

const totalPendientes = computed(() => siniestros.value.filter(s => s.estado === 'Pendiente').length);
const totalFinalizados = computed(() => siniestros.value.filter(s => s.estado === 'Finalizado').length);

function limpiarFiltros() {
  filtroTexto.value = '';
  filtroDominio.value = '';
  filtroEstado.value = null;
  filtroPrioridad.value = null;
  filtroFechaDesde.value = null;
  filtroFechaHasta.value = null;
}

function formatARS(value: number) {
  return new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS" }).format(value);
}

function proximamente() {
  toast.add({ severity: 'info', summary: 'Próximamente', detail: 'Esta funcionalidad estará disponible próximamente.', life: 3000 });
}
</script>

<template>
  <div class="flex flex-column gap-4">

    <!-- KPIs -->
    <div class="grid flex-shrink-0">
      <div class="col-12 md:col-4">
        <Card class="h-full border-left-4 border-blue-500 shadow-2">
          <template #content>
            <div class="flex justify-content-between align-items-center">
              <div>
                <span class="text-500 font-medium mb-1 block">Todos</span>
                <div class="text-900 font-bold text-3xl">{{ siniestros.length }}</div>
              </div>
              <i class="pi pi-list text-blue-500 text-3xl"></i>
            </div>
          </template>
        </Card>
      </div>
      <div class="col-12 md:col-4">
        <Card class="h-full border-left-4 border-yellow-500 shadow-2">
          <template #content>
            <div class="flex justify-content-between align-items-center">
              <div>
                <span class="text-500 font-medium mb-1 block">Pendientes</span>
                <div class="text-900 font-bold text-3xl">{{ totalPendientes }}</div>
              </div>
              <i class="pi pi-clock text-yellow-500 text-3xl"></i>
            </div>
          </template>
        </Card>
      </div>
      <div class="col-12 md:col-4">
        <Card class="h-full border-left-4 border-green-500 shadow-2">
          <template #content>
            <div class="flex justify-content-between align-items-center">
              <div>
                <span class="text-500 font-medium mb-1 block">Finalizados</span>
                <div class="text-900 font-bold text-3xl">{{ totalFinalizados }}</div>
              </div>
              <i class="pi pi-check-circle text-green-500 text-3xl"></i>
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
        <Tab :value="2"><i class="pi pi-check-circle mr-2"></i>Finalizados</Tab>
      </TabList>
    </Tabs>

    <!-- Tabla principal -->
    <div class="border-round shadow-2 surface-card overflow-hidden">

      <!-- Toolbar principal -->
      <Toolbar class="border-none border-bottom-1 surface-border border-round-top">
        <template #start>
          <span class="font-bold text-lg">Siniestros</span>
        </template>
        <template #end>
          <div class="flex gap-2">
            <Button label="Nuevo" icon="pi pi-plus" size="small" @click="showNuevo = true" />
            <Button label="Cambiar Estado" icon="pi pi-sync" severity="warning" size="small"
              :disabled="selectedSiniestros.length === 0" @click="showCambioEstado = true" />
            <Button label="Exportar" icon="pi pi-file-export" severity="success" size="small"
              :disabled="selectedSiniestros.length === 0" @click="showExport = true" />
          </div>
        </template>
      </Toolbar>

      <!-- Toolbar de selección múltiple -->
      <transition name="fade">
        <div v-if="selectedSiniestros.length > 0"
          class="flex align-items-center justify-content-between px-3 py-2 bg-primary-100 border-bottom-1 surface-border">
          <span class="font-semibold text-primary">
            <i class="pi pi-check-square mr-2"></i>{{ selectedSiniestros.length }} seleccionados
          </span>
          <Button icon="pi pi-times" text rounded size="small" severity="secondary"
            v-tooltip="'Limpiar selección'" @click="selectedSiniestros = []" />
        </div>
      </transition>

      <!-- Filtros -->
      <div class="flex flex-wrap gap-2 px-3 py-3 border-bottom-1 surface-border align-items-end">
        <IconField>
          <InputIcon class="pi pi-search" />
          <InputText v-model="filtroTexto" placeholder="Buscar asegurado, dominio..." size="small" />
        </IconField>
        <IconField>
          <InputIcon class="pi pi-car" />
          <InputText v-model="filtroDominio" placeholder="Dominio" size="small" style="width: 10rem" />
        </IconField>
        <Select v-model="filtroEstado" :options="estadoOptions" optionLabel="label" optionValue="value"
          placeholder="Estado" size="small" showClear style="width: 10rem" />
        <Select v-model="filtroPrioridad" :options="prioridadOptions" optionLabel="label" optionValue="value"
          placeholder="Prioridad" size="small" showClear style="width: 10rem" />
        <DatePicker v-model="filtroFechaDesde" placeholder="Desde" dateFormat="dd/mm/yy" size="small"
          showIcon style="width: 11rem" />
        <DatePicker v-model="filtroFechaHasta" placeholder="Hasta" dateFormat="dd/mm/yy" size="small"
          showIcon style="width: 11rem" />
        <Button icon="pi pi-filter-slash" text rounded size="small" severity="secondary"
          v-tooltip="'Limpiar filtros'" @click="limpiarFiltros" />
      </div>

      <DataTable v-model:selection="selectedSiniestros" :value="siniestrosFiltrados" dataKey="id"
        class="w-full" paginator :rows="5" :rowsPerPageOptions="[5, 15, 25]"
        paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown"
        currentPageReportTemplate="{first}-{last} de {totalRecords}">
        <Column selectionMode="multiple" headerStyle="width: 3rem"></Column>
        <Column field="id" header="ID" style="width: 4rem" class="font-bold"></Column>
        <Column field="fecha" header="Fecha" sortable style="width: 7rem"></Column>
        <Column field="dominio" header="Dominio" sortable class="font-bold"></Column>
        <Column field="asegurado" header="Asegurado" sortable></Column>
        <Column field="vehiculo" header="Vehículo" sortable></Column>
        <Column field="prioridad" header="Prioridad" sortable>
          <template #body="{ data }">
            <Tag :value="data.prioridad" :severity="prioridadSeverity[data.prioridad]" />
          </template>
        </Column>
        <Column field="montoEstimado" header="Monto" sortable>
          <template #body="{ data }">
            {{ formatARS(data.montoEstimado) }}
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

    <!-- Dialog: Exportar -->
    <Dialog v-model:visible="showExport" header="Generar Reporte" modal class="w-11 md:w-30rem">
      <div class="flex flex-column gap-3">
        <p>
          ¿En qué formato deseas exportar los
          <b>{{ selectedSiniestros.length }}</b> registros seleccionados?
        </p>
        <div class="flex justify-content-between">
          <Button label="PDF" icon="pi pi-file-pdf" severity="danger" class="flex-grow-1 mr-2" @click="proximamente" />
          <Button label="Excel" icon="pi pi-file-excel" severity="success" class="flex-grow-1" @click="proximamente" />
        </div>
      </div>
    </Dialog>

    <!-- Dialog: Cambiar Estado -->
    <Dialog v-model:visible="showCambioEstado" header="Cambiar Estado" modal class="w-11 md:w-30rem">
      <div class="flex flex-column gap-3">
        <p>Selecciona el nuevo estado para los <b>{{ selectedSiniestros.length }}</b> registros seleccionados:</p>
        <div class="flex flex-column gap-2">
          <Button v-for="opt in estadoOptions" :key="opt.value" :label="opt.label"
            :severity="estadoSeverity[opt.value] as any" outlined class="w-full"
            @click="proximamente(); showCambioEstado = false" />
        </div>
      </div>
    </Dialog>

    <!-- Dialog: Nuevo Siniestro -->
    <Dialog v-model:visible="showNuevo" header="Nuevo Siniestro" modal class="w-11 md:w-40rem">
      <div class="flex flex-column gap-3">
        <div class="grid">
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
            <label class="block mb-1 font-medium">Fecha</label>
            <DatePicker class="w-full" dateFormat="dd/mm/yy" showIcon />
          </div>
          <div class="col-12 md:col-6">
            <label class="block mb-1 font-medium">Estado</label>
            <Select :options="estadoOptions" optionLabel="label" optionValue="value" class="w-full" placeholder="Seleccionar" />
          </div>
          <div class="col-12 md:col-6">
            <label class="block mb-1 font-medium">Prioridad</label>
            <Select :options="prioridadOptions" optionLabel="label" optionValue="value" class="w-full" placeholder="Seleccionar" />
          </div>
        </div>
        <div class="flex justify-content-end gap-2 mt-2">
          <Button label="Cancelar" severity="secondary" outlined @click="showNuevo = false" />
          <Button label="Guardar" icon="pi pi-save" @click="showNuevo = false" />
        </div>
      </div>
    </Dialog>

  </div>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
