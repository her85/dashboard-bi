<script setup lang="ts">
import { ref, computed } from 'vue';
import { useToast } from 'primevue/usetoast';
import type { Documento } from '../types/documento';
import { documentosSeed } from '../data/documentos.seed';

const toast = useToast();
const documentos = ref<Documento[]>(documentosSeed);
const selectedDocs = ref<Documento[]>([]);
const showNew = ref(false);
const activeTab = ref(0);
const filterText = ref('');
const filterTipo = ref<string | null>(null);
const filterEstado = ref<string | null>(null);

const tipoOptions = [
    { label: 'Póliza', value: 'Póliza' },
    { label: 'Siniestro', value: 'Siniestro' },
    { label: 'Peritación', value: 'Peritación' },
    { label: 'Identidad', value: 'Identidad' },
    { label: 'Otro', value: 'Otro' },
];
const estadoOptions = [
    { label: 'Vigente', value: 'Vigente' },
    { label: 'Vencido', value: 'Vencido' },
    { label: 'Borrador', value: 'Borrador' },
];
const estadoSeverity: Record<string, string> = {
    'Vigente': 'success',
    'Vencido': 'danger',
    'Borrador': 'warn',
};
const formatoIcon: Record<string, string> = {
    'PDF': 'pi pi-file-pdf',
    'JPG': 'pi pi-image',
    'PNG': 'pi pi-image',
    'DOCX': 'pi pi-file-word',
    'XLSX': 'pi pi-file-excel',
};
const formatoSeverity: Record<string, string> = {
    'PDF': 'danger',
    'JPG': 'info',
    'PNG': 'info',
    'DOCX': 'secondary',
    'XLSX': 'success',
};

const filteredDocs = computed(() => {
    let list = documentos.value;
    if (activeTab.value === 1) list = list.filter(d => d.tipo === 'Póliza');
    else if (activeTab.value === 2) list = list.filter(d => d.tipo === 'Siniestro');
    else if (activeTab.value === 3) list = list.filter(d => d.tipo === 'Peritación');
    else if (activeTab.value === 4) list = list.filter(d => d.tipo === 'Identidad');
    if (filterText.value) {
        const q = filterText.value.toLowerCase();
        list = list.filter(d => d.nombre.toLowerCase().includes(q) || d.clienteNombre.toLowerCase().includes(q) || d.entidadRef.toLowerCase().includes(q));
    }
    if (filterTipo.value) list = list.filter(d => d.tipo === filterTipo.value);
    if (filterEstado.value) list = list.filter(d => d.estado === filterEstado.value);
    return list;
});

const totalVigentes = computed(() => documentos.value.filter(d => d.estado === 'Vigente').length);
const totalVencidos = computed(() => documentos.value.filter(d => d.estado === 'Vencido').length);
//const totalBorradores = computed(() => documentos.value.filter(d => d.estado === 'Borrador').length);
const tamanoTotalMb = computed(() => (documentos.value.reduce((s, d) => s + d.tamanoKb, 0) / 1024).toFixed(1));

function formatDate(str: string) {
    if (!str) return '—';
    const [y, m, d] = str.split('-');
    return `${d}/${m}/${y}`;
}
function formatSize(kb: number) {
    return kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB`;
}
function clearFilters() {
    filterText.value = '';
    filterTipo.value = null;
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
                                <span class="text-500 font-medium mb-1 block">Total documentos</span>
                                <div class="text-900 font-bold text-3xl">{{ documentos.length }}</div>
                            </div>
                            <i class="pi pi-folder text-blue-500 text-3xl"></i>
                        </div>
                    </template>
                </Card>
            </div>
            <div class="col-12 md:col-3">
                <Card class="h-full border-left-4 border-green-500 shadow-2">
                    <template #content>
                        <div class="flex justify-content-between align-items-center">
                            <div>
                                <span class="text-500 font-medium mb-1 block">Vigentes</span>
                                <div class="text-900 font-bold text-3xl">{{ totalVigentes }}</div>
                            </div>
                            <i class="pi pi-check-circle text-green-500 text-3xl"></i>
                        </div>
                    </template>
                </Card>
            </div>
            <div class="col-12 md:col-3">
                <Card class="h-full border-left-4 border-red-500 shadow-2">
                    <template #content>
                        <div class="flex justify-content-between align-items-center">
                            <div>
                                <span class="text-500 font-medium mb-1 block">Vencidos</span>
                                <div class="text-900 font-bold text-3xl">{{ totalVencidos }}</div>
                            </div>
                            <i class="pi pi-exclamation-circle text-red-500 text-3xl"></i>
                        </div>
                    </template>
                </Card>
            </div>
            <div class="col-12 md:col-3">
                <Card class="h-full border-left-4 border-indigo-500 shadow-2">
                    <template #content>
                        <div class="flex justify-content-between align-items-center">
                            <div>
                                <span class="text-500 font-medium mb-1 block">Almacenamiento</span>
                                <div class="text-900 font-bold text-3xl">{{ tamanoTotalMb }} MB</div>
                            </div>
                            <i class="pi pi-server text-indigo-500 text-3xl"></i>
                        </div>
                    </template>
                </Card>
            </div>
        </div>

        <!-- Tabs -->
        <Tabs v-model:value="activeTab" class="surface-card border-round shadow-1">
            <TabList>
                <Tab :value="0"><i class="pi pi-list mr-2"></i>Todos</Tab>
                <Tab :value="1"><i class="pi pi-shield mr-2"></i>Pólizas</Tab>
                <Tab :value="2"><i class="pi pi-car mr-2"></i>Siniestros</Tab>
                <Tab :value="3"><i class="pi pi-file-edit mr-2"></i>Peritaciones</Tab>
                <Tab :value="4"><i class="pi pi-id-card mr-2"></i>Identidad</Tab>
            </TabList>
        </Tabs>

        <!-- Tabla -->
        <div class="border-round shadow-2 surface-card overflow-hidden">
            <Toolbar class="border-none border-bottom-1 surface-border border-round-top">
                <template #start>
                    <span class="font-bold text-lg">Documentos</span>
                </template>
                <template #end>
                    <div class="flex gap-2">
                        <Button label="Cargar documento" icon="pi pi-upload" size="small" @click="showNew = true" />
                        <Button label="Descargar" icon="pi pi-download" size="small" severity="success"
                            :disabled="selectedDocs.length === 0" @click="comingSoon" />
                    </div>
                </template>
            </Toolbar>

            <div class="flex flex-wrap gap-2 px-3 py-3 border-bottom-1 surface-border align-items-end">
                <IconField>
                    <InputIcon class="pi pi-search" />
                    <InputText v-model="filterText" placeholder="Nombre, cliente, referencia..." size="small" />
                </IconField>
                <Select v-model="filterTipo" :options="tipoOptions" optionLabel="label" optionValue="value"
                    placeholder="Tipo" size="small" showClear style="width: 10rem" />
                <Select v-model="filterEstado" :options="estadoOptions" optionLabel="label" optionValue="value"
                    placeholder="Estado" size="small" showClear style="width: 10rem" />
                <Button icon="pi pi-filter-slash" text rounded size="small" severity="secondary"
                    v-tooltip="'Limpiar filtros'" @click="clearFilters" />
            </div>

            <DataTable v-model:selection="selectedDocs" :value="filteredDocs" dataKey="id" class="w-full"
                paginator :rows="10" :rowsPerPageOptions="[5, 10, 25]"
                paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown">
                <Column selectionMode="multiple" headerStyle="width: 3rem"></Column>
                <Column field="nombre" header="Nombre" sortable>
                    <template #body="{ data }">
                        <div class="flex align-items-center gap-2">
                            <i :class="formatoIcon[data.formato]" class="text-lg"></i>
                            <span class="text-sm font-medium">{{ data.nombre }}</span>
                        </div>
                    </template>
                </Column>
                <Column field="tipo" header="Tipo" sortable style="width: 9rem">
                    <template #body="{ data }">
                        <Tag :value="data.tipo" severity="info" />
                    </template>
                </Column>
                <Column field="entidadRef" header="Referencia" sortable style="width: 10rem">
                    <template #body="{ data }">
                        <span class="font-mono text-sm text-primary">{{ data.entidadRef }}</span>
                    </template>
                </Column>
                <Column field="clienteNombre" header="Cliente" sortable></Column>
                <Column field="formato" header="Formato" style="width: 7rem">
                    <template #body="{ data }">
                        <Tag :value="data.formato" :severity="formatoSeverity[data.formato]" />
                    </template>
                </Column>
                <Column field="tamanoKb" header="Tamaño" sortable style="width: 7rem">
                    <template #body="{ data }">
                        <span class="text-sm text-500">{{ formatSize(data.tamanoKb) }}</span>
                    </template>
                </Column>
                <Column field="fechaCarga" header="Cargado" sortable style="width: 8rem">
                    <template #body="{ data }">{{ formatDate(data.fechaCarga) }}</template>
                </Column>
                <Column field="cargadoPor" header="Por" style="width: 9rem">
                    <template #body="{ data }">
                        <span class="text-sm text-500">{{ data.cargadoPor }}</span>
                    </template>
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
                                v-tooltip="'Previsualizar'" @click="comingSoon" />
                            <Button icon="pi pi-download" text rounded size="small" severity="success"
                                v-tooltip="'Descargar'" @click="comingSoon" />
                            <Button icon="pi pi-trash" text rounded size="small" severity="danger"
                                v-tooltip="'Eliminar'" @click="comingSoon" />
                        </div>
                    </template>
                </Column>
            </DataTable>
        </div>
    </div>

    <!-- Dialog: Cargar documento -->
    <Dialog v-model:visible="showNew" header="Cargar documento" modal class="w-11 md:w-40rem">
        <div class="flex flex-column gap-3">
            <div class="grid">
                <div class="col-12">
                    <label class="block mb-1 font-medium">Nombre del documento</label>
                    <InputText class="w-full" placeholder="Nombre descriptivo del archivo" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Tipo</label>
                    <Select :options="tipoOptions" optionLabel="label" optionValue="value" class="w-full" placeholder="Seleccionar" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Referencia (póliza / siniestro)</label>
                    <InputText class="w-full" placeholder="POL-2024-..." />
                </div>
                <div class="col-12">
                    <label class="block mb-1 font-medium">Archivo</label>
                    <div class="surface-100 border-round border-2 border-dashed border-400 p-4 text-center cursor-pointer hover:surface-200">
                        <i class="pi pi-upload text-400 text-3xl mb-2 block"></i>
                        <span class="text-400">Arrastrá el archivo aquí o hacé click para seleccionar</span>
                    </div>
                </div>
            </div>
            <div class="flex justify-content-end gap-2 mt-2">
                <Button label="Cancelar" severity="secondary" outlined @click="showNew = false" />
                <Button label="Cargar" icon="pi pi-upload" @click="showNew = false" />
            </div>
        </div>
    </Dialog>
</template>
