<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { useToast } from 'primevue/usetoast';
import type { Usuario, RolUsuario } from '../types/usuario';
import { usuariosSeed } from '../data/usuarios.seed';

const toast = useToast();
const usuarios = ref<Usuario[]>(usuariosSeed);

const selectedUsuarios = ref<Usuario[]>([]);
const showNuevo        = ref(false);
const showEditar       = ref(false);
const showCambioEstado = ref(false);
const activeTab        = ref(0);

const usuarioEditando = ref<Partial<Usuario>>({});

// Filtros
const filtroTexto  = ref('');
const filtroRol    = ref<RolUsuario | null>(null);
const filtroEstado = ref<string | null>(null);

const rolOptions: { label: string; value: RolUsuario }[] = [
    { label: 'Administrador', value: 'Administrador' },
    { label: 'Supervisor',    value: 'Supervisor'    },
    { label: 'Agente',        value: 'Agente'        },
    { label: 'Perito',        value: 'Perito'        },
    { label: 'Auditor',       value: 'Auditor'       },
];

const estadoOptions = [
    { label: 'Activo',     value: 'Activo'     },
    { label: 'Inactivo',   value: 'Inactivo'   },
    { label: 'Suspendido', value: 'Suspendido' },
];

const rolSeverity: Record<RolUsuario, string> = {
    'Administrador': 'danger',
    'Supervisor':    'warn',
    'Agente':        'info',
    'Perito':        'success',
    'Auditor':       'secondary',
};

const estadoSeverity: Record<string, string> = {
    'Activo':     'success',
    'Inactivo':   'secondary',
    'Suspendido': 'warning',
};

watch(activeTab, () => { filtroRol.value = null; });

const usuariosFiltrados = computed(() => {
    let list = usuarios.value;

    if (activeTab.value === 1) list = list.filter(u => u.rol === 'Agente');
    else if (activeTab.value === 2) list = list.filter(u => u.rol === 'Perito');
    else if (activeTab.value === 3) list = list.filter(u => ['Administrador', 'Supervisor', 'Auditor'].includes(u.rol));

    if (filtroTexto.value) {
        const q = filtroTexto.value.toLowerCase();
        list = list.filter(u =>
            u.nombre.toLowerCase().includes(q) ||
            u.apellido.toLowerCase().includes(q) ||
            u.email.toLowerCase().includes(q) ||
            (u.matricula?.toLowerCase().includes(q) ?? false)
        );
    }
    if (filtroRol.value) list = list.filter(u => u.rol === filtroRol.value);
    if (filtroEstado.value) list = list.filter(u => u.estado === filtroEstado.value);

    return list;
});

const totalActivos  = computed(() => usuarios.value.filter(u => u.estado === 'Activo').length);
const totalAgentes  = computed(() => usuarios.value.filter(u => u.rol === 'Agente').length);
const totalPeritos  = computed(() => usuarios.value.filter(u => u.rol === 'Perito').length);
const totalAdmins   = computed(() => usuarios.value.filter(u => ['Administrador', 'Supervisor', 'Auditor'].includes(u.rol)).length);

function limpiarFiltros() {
    filtroTexto.value  = '';
    filtroRol.value    = null;
    filtroEstado.value = null;
}

function abrirEditar(usuario: Usuario) {
    usuarioEditando.value = { ...usuario };
    showEditar.value = true;
}

function proximamente() {
    toast.add({ severity: 'info', summary: 'Próximamente', detail: 'Esta funcionalidad estará disponible próximamente.', life: 3000 });
}

function formatFecha(str: string) {
    if (!str) return '-';
    const [y, m, d] = str.split('-');
    return `${d}/${m}/${y}`;
}

function esPerito(rol: RolUsuario) {
    return rol === 'Perito';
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
                                <span class="text-500 font-medium mb-1 block">Usuarios Activos</span>
                                <div class="text-900 font-bold text-3xl">{{ totalActivos }}</div>
                            </div>
                            <i class="pi pi-users text-blue-500 text-3xl"></i>
                        </div>
                    </template>
                </Card>
            </div>
            <div class="col-12 md:col-3">
                <Card class="h-full border-left-4 border-cyan-500 shadow-2">
                    <template #content>
                        <div class="flex justify-content-between align-items-center">
                            <div>
                                <span class="text-500 font-medium mb-1 block">Agentes</span>
                                <div class="text-900 font-bold text-3xl">{{ totalAgentes }}</div>
                            </div>
                            <i class="pi pi-briefcase text-cyan-500 text-3xl"></i>
                        </div>
                    </template>
                </Card>
            </div>
            <div class="col-12 md:col-3">
                <Card class="h-full border-left-4 border-green-500 shadow-2">
                    <template #content>
                        <div class="flex justify-content-between align-items-center">
                            <div>
                                <span class="text-500 font-medium mb-1 block">Peritos</span>
                                <div class="text-900 font-bold text-3xl">{{ totalPeritos }}</div>
                            </div>
                            <i class="pi pi-file-edit text-green-500 text-3xl"></i>
                        </div>
                    </template>
                </Card>
            </div>
            <div class="col-12 md:col-3">
                <Card class="h-full border-left-4 border-purple-500 shadow-2">
                    <template #content>
                        <div class="flex justify-content-between align-items-center">
                            <div>
                                <span class="text-500 font-medium mb-1 block">Admins / Staff</span>
                                <div class="text-900 font-bold text-3xl">{{ totalAdmins }}</div>
                            </div>
                            <i class="pi pi-shield text-purple-500 text-3xl"></i>
                        </div>
                    </template>
                </Card>
            </div>
        </div>

        <!-- Tabs -->
        <Tabs v-model:value="activeTab" class="surface-card border-round shadow-1">
            <TabList>
                <Tab :value="0"><i class="pi pi-list mr-2"></i>Todos</Tab>
                <Tab :value="1"><i class="pi pi-briefcase mr-2"></i>Agentes</Tab>
                <Tab :value="2"><i class="pi pi-file-edit mr-2"></i>Peritos</Tab>
                <Tab :value="3"><i class="pi pi-shield mr-2"></i>Administración</Tab>
            </TabList>
        </Tabs>

        <!-- Tabla principal -->
        <div class="border-round shadow-2 surface-card overflow-hidden">

            <!-- Toolbar -->
            <Toolbar class="border-none border-bottom-1 surface-border border-round-top">
                <template #start>
                    <span class="font-bold text-lg">Usuarios del sistema</span>
                </template>
                <template #end>
                    <div class="flex gap-2">
                        <Button label="Nuevo Usuario" icon="pi pi-user-plus" size="small" @click="showNuevo = true" />
                        <Button label="Cambiar Estado" icon="pi pi-sync" severity="warning" size="small"
                            :disabled="selectedUsuarios.length === 0" @click="showCambioEstado = true" />
                        <Button label="Exportar" icon="pi pi-file-export" severity="success" size="small"
                            :disabled="selectedUsuarios.length === 0" @click="proximamente" />
                    </div>
                </template>
            </Toolbar>

            <!-- Indicador selección múltiple -->
            <transition name="fade">
                <div v-if="selectedUsuarios.length > 0"
                    class="flex align-items-center justify-content-between px-3 py-2 bg-primary-100 border-bottom-1 surface-border">
                    <span class="font-semibold text-primary">
                        <i class="pi pi-check-square mr-2"></i>{{ selectedUsuarios.length }} seleccionados
                    </span>
                    <Button icon="pi pi-times" text rounded size="small" severity="secondary"
                        v-tooltip="'Limpiar selección'" @click="selectedUsuarios = []" />
                </div>
            </transition>

            <!-- Filtros -->
            <div class="flex flex-wrap gap-2 px-3 py-3 border-bottom-1 surface-border align-items-end">
                <IconField>
                    <InputIcon class="pi pi-search" />
                    <InputText v-model="filtroTexto" placeholder="Buscar nombre, email, matrícula..." size="small" />
                </IconField>
                <Select v-model="filtroRol" :options="rolOptions" optionLabel="label" optionValue="value"
                    placeholder="Rol" size="small" showClear style="width: 11rem" />
                <Select v-model="filtroEstado" :options="estadoOptions" optionLabel="label" optionValue="value"
                    placeholder="Estado" size="small" showClear style="width: 10rem" />
                <Button icon="pi pi-filter-slash" text rounded size="small" severity="secondary"
                    v-tooltip="'Limpiar filtros'" @click="limpiarFiltros" />
            </div>

            <DataTable v-model:selection="selectedUsuarios" :value="usuariosFiltrados" dataKey="id"
                class="w-full" paginator :rows="5" :rowsPerPageOptions="[5, 15, 25]"
                paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown"
                currentPageReportTemplate="{first}-{last} de {totalRecords}">
                <Column selectionMode="multiple" headerStyle="width: 3rem"></Column>

                <Column header="Usuario" sortable sortField="apellido">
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

                <Column field="rol" header="Rol" sortable style="width: 10rem">
                    <template #body="{ data }">
                        <Tag :value="data.rol" :severity="rolSeverity[data.rol as RolUsuario]" />
                    </template>
                </Column>

                <Column header="Matrícula / Zona" style="width: 12rem">
                    <template #body="{ data }">
                        <div v-if="esPerito(data.rol) || data.zona">
                            <div v-if="data.matricula" class="font-semibold text-sm">{{ data.matricula }}</div>
                            <div v-if="data.zona" class="text-500 text-sm">{{ data.zona }}</div>
                        </div>
                        <span v-else class="text-300">—</span>
                    </template>
                </Column>

                <Column field="telefono" header="Teléfono" style="width: 10rem"></Column>

                <Column field="fechaAlta" header="Alta" sortable style="width: 7rem">
                    <template #body="{ data }">{{ formatFecha(data.fechaAlta) }}</template>
                </Column>

                <Column field="ultimoAcceso" header="Último acceso" sortable style="width: 9rem">
                    <template #body="{ data }">{{ formatFecha(data.ultimoAcceso) }}</template>
                </Column>

                <Column field="estado" header="Estado" sortable style="width: 8rem">
                    <template #body="{ data }">
                        <Tag :value="data.estado" :severity="estadoSeverity[data.estado]" />
                    </template>
                </Column>

                <Column header="Acciones" style="width: 8rem">
                    <template #body="{ data }">
                        <div class="flex gap-1">
                            <Button icon="pi pi-pencil" text rounded size="small" severity="warning"
                                v-tooltip="'Editar'" @click="abrirEditar(data)" />
                            <Button icon="pi pi-key" text rounded size="small" severity="info"
                                v-tooltip="'Resetear contraseña'" @click="proximamente" />
                            <Button icon="pi pi-trash" text rounded size="small" severity="danger"
                                v-tooltip="'Eliminar'" @click="proximamente" />
                        </div>
                    </template>
                </Column>
            </DataTable>
        </div>
    </div>

    <!-- Dialog: Cambiar Estado -->
    <Dialog v-model:visible="showCambioEstado" header="Cambiar Estado" modal class="w-11 md:w-30rem">
        <div class="flex flex-column gap-3">
            <p>Selecciona el nuevo estado para los <b>{{ selectedUsuarios.length }}</b> usuarios seleccionados:</p>
            <div class="flex flex-column gap-2">
                <Button v-for="opt in estadoOptions" :key="opt.value" :label="opt.label"
                    :severity="estadoSeverity[opt.value] as any" outlined class="w-full"
                    @click="proximamente(); showCambioEstado = false" />
            </div>
        </div>
    </Dialog>

    <!-- Dialog: Nuevo Usuario -->
    <Dialog v-model:visible="showNuevo" header="Nuevo Usuario" modal class="w-11 md:w-40rem">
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
                <div class="col-12">
                    <label class="block mb-1 font-medium">Email</label>
                    <InputText class="w-full" placeholder="usuario@insurtech.com" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Teléfono</label>
                    <InputText class="w-full" placeholder="11-0000-0000" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Rol</label>
                    <Select :options="rolOptions" optionLabel="label" optionValue="value"
                        class="w-full" placeholder="Seleccionar" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Estado</label>
                    <Select :options="estadoOptions" optionLabel="label" optionValue="value"
                        class="w-full" placeholder="Seleccionar" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Fecha de Alta</label>
                    <DatePicker class="w-full" dateFormat="dd/mm/yy" showIcon />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Matrícula <span class="text-400 font-normal">(peritos)</span></label>
                    <InputText class="w-full" placeholder="PER-0000" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Zona <span class="text-400 font-normal">(peritos / agentes)</span></label>
                    <InputText class="w-full" placeholder="Ej: CABA / GBA Norte" />
                </div>
            </div>
            <div class="flex justify-content-end gap-2 mt-2">
                <Button label="Cancelar" severity="secondary" outlined @click="showNuevo = false" />
                <Button label="Guardar" icon="pi pi-save" @click="showNuevo = false" />
            </div>
        </div>
    </Dialog>

    <!-- Dialog: Editar Usuario -->
    <Dialog v-model:visible="showEditar" header="Editar Usuario" modal class="w-11 md:w-40rem">
        <div class="flex flex-column gap-3">
            <div class="grid">
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Nombre</label>
                    <InputText v-model="usuarioEditando.nombre" class="w-full" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Apellido</label>
                    <InputText v-model="usuarioEditando.apellido" class="w-full" />
                </div>
                <div class="col-12">
                    <label class="block mb-1 font-medium">Email</label>
                    <InputText v-model="usuarioEditando.email" class="w-full" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Teléfono</label>
                    <InputText v-model="usuarioEditando.telefono" class="w-full" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Rol</label>
                    <Select v-model="usuarioEditando.rol" :options="rolOptions" optionLabel="label" optionValue="value"
                        class="w-full" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Estado</label>
                    <Select v-model="usuarioEditando.estado" :options="estadoOptions" optionLabel="label" optionValue="value"
                        class="w-full" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Matrícula</label>
                    <InputText v-model="usuarioEditando.matricula" class="w-full" placeholder="PER-0000" />
                </div>
                <div class="col-12 md:col-6">
                    <label class="block mb-1 font-medium">Zona</label>
                    <InputText v-model="usuarioEditando.zona" class="w-full" />
                </div>
            </div>
            <div class="flex justify-content-end gap-2 mt-2">
                <Button label="Cancelar" severity="secondary" outlined @click="showEditar = false" />
                <Button label="Guardar cambios" icon="pi pi-save" @click="showEditar = false" />
            </div>
        </div>
    </Dialog>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
