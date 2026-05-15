<script setup lang="ts">
import { ref, computed } from 'vue';
import { useToast } from 'primevue/usetoast';
import type { Notificacion } from '../types/notificacion';
import { notificacionesSeed } from '../data/notificaciones.seed';

const toast = useToast();
const notificaciones = ref<Notificacion[]>(notificacionesSeed);
const activeTab = ref(0);
const filterText = ref('');
const filterTipo = ref<string | null>(null);

const tipoOptions = [
    { label: 'Urgente', value: 'Urgente' },
    { label: 'Alerta', value: 'Alerta' },
    { label: 'Advertencia', value: 'Advertencia' },
    { label: 'Info', value: 'Info' },
];
const tipoSeverity: Record<string, string> = {
    'Urgente': 'danger',
    'Alerta': 'warn',
    'Advertencia': 'contrast',
    'Info': 'info',
};
const tipoIcon: Record<string, string> = {
    'Urgente': 'pi-exclamation-triangle',
    'Alerta': 'pi-bell',
    'Advertencia': 'pi-info-circle',
    'Info': 'pi-check-circle',
};

const filteredNotificaciones = computed(() => {
    let list = notificaciones.value;
    if (activeTab.value === 1) list = list.filter(n => !n.leida);
    else if (activeTab.value === 2) list = list.filter(n => n.tipo === 'Urgente');
    if (filterText.value) {
        const q = filterText.value.toLowerCase();
        list = list.filter(n => n.titulo.toLowerCase().includes(q) || n.mensaje.toLowerCase().includes(q));
    }
    if (filterTipo.value) list = list.filter(n => n.tipo === filterTipo.value);
    return list;
});

const noLeidas = computed(() => notificaciones.value.filter(n => !n.leida).length);
const urgentes = computed(() => notificaciones.value.filter(n => n.tipo === 'Urgente').length);
const alertas = computed(() => notificaciones.value.filter(n => n.tipo === 'Alerta').length);

function formatDateTime(str: string) {
    if (!str) return '—';
    const dt = new Date(str);
    return dt.toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric' })
        + ' ' + dt.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' });
}
function markRead(id: string) {
    const n = notificaciones.value.find(n => n.id === id);
    if (n) n.leida = true;
}
function markAllRead() {
    notificaciones.value.forEach(n => n.leida = true);
    toast.add({ severity: 'success', summary: 'Listo', detail: 'Todas las notificaciones marcadas como leídas.', life: 2500 });
}
function deleteNotif(id: string) {
    notificaciones.value = notificaciones.value.filter(n => n.id !== id);
}
function clearFilters() {
    filterText.value = '';
    filterTipo.value = null;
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
                                <span class="text-500 font-medium mb-1 block">Total</span>
                                <div class="text-900 font-bold text-3xl">{{ notificaciones.length }}</div>
                            </div>
                            <i class="pi pi-bell text-blue-500 text-3xl"></i>
                        </div>
                    </template>
                </Card>
            </div>
            <div class="col-12 md:col-3">
                <Card class="h-full border-left-4 border-indigo-500 shadow-2">
                    <template #content>
                        <div class="flex justify-content-between align-items-center">
                            <div>
                                <span class="text-500 font-medium mb-1 block">No leídas</span>
                                <div class="text-900 font-bold text-3xl">{{ noLeidas }}</div>
                            </div>
                            <i class="pi pi-envelope text-indigo-500 text-3xl"></i>
                        </div>
                    </template>
                </Card>
            </div>
            <div class="col-12 md:col-3">
                <Card class="h-full border-left-4 border-red-500 shadow-2">
                    <template #content>
                        <div class="flex justify-content-between align-items-center">
                            <div>
                                <span class="text-500 font-medium mb-1 block">Urgentes</span>
                                <div class="text-900 font-bold text-3xl">{{ urgentes }}</div>
                            </div>
                            <i class="pi pi-exclamation-triangle text-red-500 text-3xl"></i>
                        </div>
                    </template>
                </Card>
            </div>
            <div class="col-12 md:col-3">
                <Card class="h-full border-left-4 border-yellow-500 shadow-2">
                    <template #content>
                        <div class="flex justify-content-between align-items-center">
                            <div>
                                <span class="text-500 font-medium mb-1 block">Alertas</span>
                                <div class="text-900 font-bold text-3xl">{{ alertas }}</div>
                            </div>
                            <i class="pi pi-info-circle text-yellow-500 text-3xl"></i>
                        </div>
                    </template>
                </Card>
            </div>
        </div>

        <!-- Tabs -->
        <Tabs v-model:value="activeTab" class="surface-card border-round shadow-1">
            <TabList>
                <Tab :value="0"><i class="pi pi-list mr-2"></i>Todas</Tab>
                <Tab :value="1">
                    <i class="pi pi-envelope mr-2"></i>No leídas
                    <span v-if="noLeidas > 0" class="ml-2 bg-primary text-white border-round-xl px-2 py-1 text-xs font-bold">{{ noLeidas }}</span>
                </Tab>
                <Tab :value="2"><i class="pi pi-exclamation-triangle mr-2"></i>Urgentes</Tab>
            </TabList>
        </Tabs>

        <!-- Lista de notificaciones -->
        <div class="border-round shadow-2 surface-card overflow-hidden">
            <Toolbar class="border-none border-bottom-1 surface-border border-round-top">
                <template #start>
                    <span class="font-bold text-lg">Bandeja de notificaciones</span>
                </template>
                <template #end>
                    <div class="flex gap-2">
                        <Button label="Marcar todas como leídas" icon="pi pi-check-square" size="small" severity="secondary" outlined
                            :disabled="noLeidas === 0" @click="markAllRead" />
                    </div>
                </template>
            </Toolbar>

            <!-- Filtros -->
            <div class="flex flex-wrap gap-2 px-3 py-3 border-bottom-1 surface-border align-items-end">
                <IconField>
                    <InputIcon class="pi pi-search" />
                    <InputText v-model="filterText" placeholder="Buscar en notificaciones..." size="small" />
                </IconField>
                <Select v-model="filterTipo" :options="tipoOptions" optionLabel="label" optionValue="value"
                    placeholder="Tipo" size="small" showClear style="width: 11rem" />
                <Button icon="pi pi-filter-slash" text rounded size="small" severity="secondary"
                    v-tooltip="'Limpiar filtros'" @click="clearFilters" />
            </div>

            <!-- Feed de notificaciones -->
            <div class="flex flex-column">
                <transition-group name="fade">
                    <div v-for="notif in filteredNotificaciones" :key="notif.id"
                        class="flex align-items-start gap-3 px-4 py-3 border-bottom-1 surface-border cursor-pointer hover:surface-100 transition-colors transition-duration-150"
                        :class="!notif.leida ? 'surface-50' : ''"
                        @click="markRead(notif.id)">

                        <!-- Icono de tipo -->
                        <div class="flex-shrink-0 border-circle flex align-items-center justify-content-center mt-1"
                            style="width: 2.5rem; height: 2.5rem"
                            :class="{
                                'bg-red-100': notif.tipo === 'Urgente',
                                'bg-yellow-100': notif.tipo === 'Alerta',
                                'bg-blue-100': notif.tipo === 'Advertencia',
                                'bg-green-100': notif.tipo === 'Info',
                            }">
                            <i :class="['pi', tipoIcon[notif.tipo]]"
                                :style="{
                                    color: notif.tipo === 'Urgente' ? '#ef4444' :
                                           notif.tipo === 'Alerta' ? '#f59e0b' :
                                           notif.tipo === 'Advertencia' ? '#6366f1' : '#22c55e'
                                }"></i>
                        </div>

                        <!-- Contenido -->
                        <div class="flex-grow-1 min-w-0">
                            <div class="flex align-items-center gap-2 mb-1">
                                <span class="font-semibold" :class="!notif.leida ? 'text-900' : 'text-600'">
                                    {{ notif.titulo }}
                                </span>
                                <Tag :value="notif.tipo" :severity="tipoSeverity[notif.tipo]" style="font-size: 0.65rem" />
                                <span v-if="!notif.leida" class="w-2 h-2 border-circle bg-primary flex-shrink-0" style="width: 0.5rem; height: 0.5rem; border-radius:50%; background: var(--p-primary-color);"></span>
                            </div>
                            <p class="text-500 text-sm m-0 mb-1">{{ notif.mensaje }}</p>
                            <span class="text-400 text-xs">{{ formatDateTime(notif.fecha) }} · {{ notif.origen }}</span>
                        </div>

                        <!-- Acciones -->
                        <div class="flex gap-1 flex-shrink-0">
                            <Button v-if="notif.accion" icon="pi pi-arrow-right" text rounded size="small" severity="info"
                                v-tooltip="'Ir al módulo'" @click.stop="() => {}" />
                            <Button icon="pi pi-trash" text rounded size="small" severity="danger"
                                v-tooltip="'Eliminar'" @click.stop="deleteNotif(notif.id)" />
                        </div>
                    </div>
                </transition-group>

                <div v-if="filteredNotificaciones.length === 0" class="p-6 text-center text-500">
                    <i class="pi pi-bell-slash text-4xl mb-3 block text-300"></i>
                    <span>No hay notificaciones en esta sección</span>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
