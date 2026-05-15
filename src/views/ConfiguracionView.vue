<script setup lang="ts">
import { ref } from 'vue';
import { useConfigStore } from '../stores/config';
import { useToast } from 'primevue/usetoast';

const config = useConfigStore();
const toast = useToast();

const perfil = ref({
    nombre: 'Juan Díaz',
    email: 'juan.diaz@aseguradora.com',
    rol: 'Analista',
    telefono: '+54 11 4567-8900',
    sucursal: 'Sede Central - Buenos Aires',
});

const notificaciones = ref({
    emailNuevoCaso: true,
    emailCambioEstado: true,
    emailResumenDiario: false,
    appNuevoCaso: true,
    appMenciones: true,
});

const colorSwatches = [
    { name: 'indigo',  label: 'Índigo',    color: '#6366f1' },
    { name: 'emerald', label: 'Esmeralda', color: '#10b981' },
    { name: 'violet',  label: 'Violeta',   color: '#8b5cf6' },
    { name: 'rose',    label: 'Rosa',      color: '#f43f5e' },
    { name: 'amber',   label: 'Ámbar',     color: '#f59e0b' },
    { name: 'sky',     label: 'Cielo',     color: '#0ea5e9' },
];

function guardarPerfil() {
    toast.add({ severity: 'success', summary: 'Guardado', detail: 'Perfil actualizado correctamente.', life: 3000 });
}

function guardarNotificaciones() {
    toast.add({ severity: 'success', summary: 'Guardado', detail: 'Preferencias de notificación guardadas.', life: 3000 });
}
</script>

<template>
    <div class="flex flex-column gap-4">

        <!-- Perfil -->
        <Card class="shadow-2">
            <template #header>
                <div class="flex align-items-center gap-3 px-4 pt-4">
                    <i class="pi pi-user text-primary text-2xl"></i>
                    <span class="font-bold text-lg">Perfil de Usuario</span>
                </div>
            </template>
            <template #content>
                <div class="flex align-items-center gap-4 mb-4">
                    <Avatar label="JD" shape="circle" size="xlarge" class="flex-shrink-0" />
                    <div>
                        <div class="font-bold text-xl text-900">{{ perfil.nombre }}</div>
                        <div class="text-500 mt-1">{{ perfil.email }}</div>
                        <Tag :value="perfil.rol" severity="info" class="mt-2" />
                    </div>
                </div>
                <div class="grid">
                    <div class="col-12 md:col-6">
                        <label class="block text-700 font-medium mb-2">Nombre completo</label>
                        <InputText v-model="perfil.nombre" class="w-full" />
                    </div>
                    <div class="col-12 md:col-6">
                        <label class="block text-700 font-medium mb-2">Email</label>
                        <InputText v-model="perfil.email" class="w-full" />
                    </div>
                    <div class="col-12 md:col-6">
                        <label class="block text-700 font-medium mb-2">Teléfono</label>
                        <InputText v-model="perfil.telefono" class="w-full" />
                    </div>
                    <div class="col-12 md:col-6">
                        <label class="block text-700 font-medium mb-2">Sucursal</label>
                        <InputText v-model="perfil.sucursal" class="w-full" />
                    </div>
                </div>
                <div class="flex justify-content-end mt-3">
                    <Button label="Guardar cambios" icon="pi pi-check" @click="guardarPerfil" />
                </div>
            </template>
        </Card>

        <!-- Apariencia -->
        <Card class="shadow-2">
            <template #header>
                <div class="flex align-items-center gap-3 px-4 pt-4">
                    <i class="pi pi-palette text-primary text-2xl"></i>
                    <span class="font-bold text-lg">Apariencia</span>
                </div>
            </template>
            <template #content>
                <div class="flex flex-column gap-4">
                    <div class="flex justify-content-between align-items-center">
                        <div>
                            <div class="font-medium text-900">Modo Oscuro</div>
                            <div class="text-500 text-sm mt-1">Cambia entre tema claro y oscuro</div>
                        </div>
                        <ToggleButton
                            v-model="config.darkMode"
                            onLabel="Encendido"
                            offLabel="Apagado"
                            onIcon="pi pi-moon"
                            offIcon="pi pi-sun"
                        />
                    </div>
                    <Divider class="my-0" />
                    <div>
                        <div class="font-medium text-900 mb-1">Color del Tema</div>
                        <div class="text-500 text-sm mb-3">Seleccioná el color primario de la interfaz</div>
                        <div class="flex gap-3 flex-wrap">
                            <button
                                v-for="swatch in colorSwatches"
                                :key="swatch.name"
                                :title="swatch.label"
                                :style="{ backgroundColor: swatch.color, width: '2.5rem', height: '2.5rem' }"
                                class="border-circle border-none cursor-pointer flex align-items-center justify-content-center p-0 shadow-1"
                                @click="config.primaryColor = swatch.name"
                            >
                                <i
                                    v-if="config.primaryColor === swatch.name"
                                    class="pi pi-check"
                                    style="color: white; font-size: 0.8rem; font-weight: 700"
                                ></i>
                            </button>
                        </div>
                    </div>
                </div>
            </template>
        </Card>

        <!-- Notificaciones -->
        <Card class="shadow-2">
            <template #header>
                <div class="flex align-items-center gap-3 px-4 pt-4">
                    <i class="pi pi-bell text-primary text-2xl"></i>
                    <span class="font-bold text-lg">Notificaciones</span>
                </div>
            </template>
            <template #content>
                <div class="flex flex-column gap-3">
                    <div class="text-700 font-medium mb-1">Correo electrónico</div>
                    <div v-for="(label, key) in { emailNuevoCaso: 'Nuevo caso asignado', emailCambioEstado: 'Cambio de estado en caso', emailResumenDiario: 'Resumen diario' }" :key="key"
                        class="flex justify-content-between align-items-center py-2 border-bottom-1 surface-border">
                        <span class="text-900">{{ label }}</span>
                        <ToggleButton
                            v-model="(notificaciones as any)[key]"
                            onLabel="Sí"
                            offLabel="No"
                            onIcon="pi pi-check"
                            offIcon="pi pi-times"
                        />
                    </div>
                    <div class="text-700 font-medium mt-2 mb-1">En la aplicación</div>
                    <div v-for="(label, key) in { appNuevoCaso: 'Nuevo caso ingresado', appMenciones: 'Menciones y alertas' }" :key="key"
                        class="flex justify-content-between align-items-center py-2 border-bottom-1 surface-border">
                        <span class="text-900">{{ label }}</span>
                        <ToggleButton
                            v-model="(notificaciones as any)[key]"
                            onLabel="Sí"
                            offLabel="No"
                            onIcon="pi pi-check"
                            offIcon="pi pi-times"
                        />
                    </div>
                </div>
                <div class="flex justify-content-end mt-4">
                    <Button label="Guardar preferencias" icon="pi pi-check" @click="guardarNotificaciones" />
                </div>
            </template>
        </Card>

    </div>
</template>
