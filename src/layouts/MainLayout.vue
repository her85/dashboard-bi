<script setup lang="ts">
import { ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
//import { useToast } from 'primevue/usetoast';
import { useConfigStore } from '../stores/config';
import ChatWidget from '../components/ChatWidget.vue';

const config = useConfigStore();
//const toast = useToast();
const router = useRouter();
const route = useRoute();
const sidebarCollapsed = ref(false);
const mobileDrawerVisible = ref(false);
const visibleRight = ref(false);

const menuGroups = [
    {
        label: 'General',
        items: [
            { label: 'Inicio', icon: 'pi pi-home', to: '/dashboard' },
        ],
    },
    {
        label: 'Operaciones',
        items: [
            { label: 'Clientes', icon: 'pi pi-users', to: '/client' },
            /**{ label: 'Productos', icon: 'pi pi-box', to: '/productos' },*/
            { label: 'Pólizas', icon: 'pi pi-shield', to: '/polizas' },
            { label: 'Siniestros', icon: 'pi pi-car', to: '/siniestros' },
            { label: 'Peritaciones', icon: 'pi pi-file-edit', to: '/peritaciones' },
            /*{ label: 'Pagos', icon: 'pi pi-credit-card', to: '/pagos' },
            { label: 'Documentos', icon: 'pi pi-folder-open', to: '/documentos' },*/
        ],
    },
    {
        label: 'Análisis',
        items: [
            { label: 'Reportes', icon: 'pi pi-chart-bar', to: '/reportes' },
           /** { label: 'Notificaciones', icon: 'pi pi-bell', to: '/notificaciones' },*/
            { label: 'Calendario', icon: 'pi pi-calendar', to: '/calendario' },
        ],
    },
    {
        label: 'Sistema',
        items: [
            { label: 'Usuarios', icon: 'pi pi-user-edit', to: '/usuarios' },
            { label: 'Auditoría', icon: 'pi pi-history', to: '/auditoria' },
           /** { label: 'Configuración', icon: 'pi pi-cog', to: '/configuracion' },
            { label: 'Plantilla', icon: 'pi pi-file', to: '/template' },*/
        ],
    },
];

const colorSwatches = [
    { name: 'indigo', label: 'Índigo', color: '#6366f1' },
    { name: 'emerald', label: 'Esmeralda', color: '#10b981' },
    { name: 'violet', label: 'Violeta', color: '#8b5cf6' },
    { name: 'rose', label: 'Rosa', color: '#f43f5e' },
    { name: 'amber', label: 'Ámbar', color: '#f59e0b' },
    { name: 'sky', label: 'Cielo', color: '#0ea5e9' },
];

// Presets de PrimeVue — ver config.ts sección PRESETS DE TEMA
const themeOptions = [
    { label: 'Aura', value: 'aura' },
    { label: 'Lara', value: 'lara' },
    { label: 'Nora', value: 'nora' },
];

// Paletas de superficie — ver config.ts sección PALETAS DE SUPERFICIE
const surfaceOptions = [
    { label: 'Claro (Zinc)',   value: 'light',  color: '#fafafa', checkColor: '#1a1a1a' },
    { label: 'Medio (Slate)',  value: 'medium', color: '#94a3b8', checkColor: '#ffffff' },
    { label: 'Oscuro (Stone)', value: 'dark',   color: '#57534e', checkColor: '#ffffff' },
];

// Familias tipográficas — ver main.css sección 3
/**const fontFamilyOptions = [
    { label: 'Inter',   value: 'inter',   preview: "'Inter', sans-serif" },
    { label: 'Roboto',  value: 'roboto',  preview: "'Roboto', sans-serif" },
    { label: 'Lato',    value: 'lato',    preview: "'Lato', sans-serif" },
    { label: 'Nunito',  value: 'nunito',  preview: "'Nunito', sans-serif" },
    { label: 'Sistema', value: 'system',  preview: 'system-ui, sans-serif' },
];

// Tamaños de fuente — ver main.css sección 4
const fontSizeOptions = [
    { label: 'Compacto',    value: 'compact',     size: '13px' },
    { label: 'Normal',      value: 'normal',      size: '14px' },
    { label: 'Cómodo',      value: 'comfortable', size: '16px' },
];*/

function isActive(to: string) {
    return route.path === to || (to !== '/' && route.path.startsWith(to));
}

function navigate(to: string) {
    router.push(to);
    mobileDrawerVisible.value = false;
}

function onHamburgerClick() {
    if (window.innerWidth >= 768) {
        sidebarCollapsed.value = !sidebarCollapsed.value;
    } else {
        mobileDrawerVisible.value = true;
    }
}

function handleLogout() {
    visibleRight.value = false;
    router.push('/dashboard');
}
</script>

<template>
    <div class="flex h-screen overflow-hidden surface-ground">
        <Toast />

        <!-- Mobile Drawer (solo visible en mobile) -->
        <Drawer v-model:visible="mobileDrawerVisible" header="Módulos" class="w-full"
            :pt="{
                root:         { style: 'background: #0f2944' },
                header:       { style: 'background: #0f2944; border-bottom: 1px solid rgba(255,255,255,0.1)' },
                title:        { style: 'color: #90caf9; font-weight: 700' },
                closeButton:  { style: 'color: rgba(255,255,255,0.6)' },
                content:      { style: 'background: #0f2944' }
            }">
            <nav class="flex flex-column gap-1 p-2">
                <template v-for="group in menuGroups" :key="group.label">
                    <!-- Separador de grupo -->
                    <div class="px-2 pt-3 pb-1">
                        <span class="text-base font-bold uppercase" style="color: rgba(255,255,255,0.45)">{{ group.label }}</span>
                    </div>
                    <button v-for="item in group.items" :key="item.label"
                        class="sidebar-item flex align-items-center gap-3 p-3 border-round border-none cursor-pointer w-full text-left"
                        :class="isActive(item.to) ? 'sidebar-item--active' : ''" @click="navigate(item.to)">
                        <i :class="item.icon" class="text-base"></i>
                        <span>{{ item.label }}</span>
                    </button>
                </template>
            </nav>
        </Drawer>

        <!-- ============================================================
             SIDEBAR DESKTOP (oculto en mobile)
             ─ OPCIÓN 1 (comentada): usa tokens del tema PrimeVue.
               El color se adapta automáticamente al tema claro/oscuro
               y al color primario seleccionado. No requiere CSS extra.
             ─ OPCIÓN 2 (activa): fondo azul marino fijo (#0f2944).
               Color estático, independiente del tema. Requiere las
               clases .sidebar-dark definidas en <style scoped>.
             Para cambiar: descomenta la opción deseada y comenta la otra.
             ============================================================ -->

        <!-- OPCIÓN 1 — Sidebar con tokens del tema PrimeVue (surface-card / text-primary)
        <aside
            class="hidden md:flex flex-column flex-shrink-0 h-screen overflow-hidden border-right-1 surface-border surface-card transition-all transition-duration-200"
            :style="{ width: sidebarCollapsed ? '4rem' : '14rem' }">
            <div class="flex align-items-center p-3 border-bottom-1 surface-border flex-shrink-0"
                :class="sidebarCollapsed ? 'justify-content-center' : 'gap-2'" style="height: 3.5rem">
                <i class="pi pi-shield text-primary text-xl flex-shrink-0"></i>
                <span v-if="!sidebarCollapsed"
                    class="font-bold text-primary white-space-nowrap overflow-hidden">Siniestros Pro</span>
            </div>
            <nav class="flex-grow-1 flex flex-column p-2 overflow-y-auto" style="gap: 0">
                <template v-for="group in menuGroups" :key="group.label">
                    <div v-if="!sidebarCollapsed" class="px-2 pt-3 pb-1">
                        <span class="text-xs font-bold uppercase text-400">{{ group.label }}</span>
                    </div>
                    <div v-else class="my-2 mx-2 border-top-1 surface-border"></div>
                    <button v-for="item in group.items" :key="item.label"
                        v-tooltip.right="sidebarCollapsed ? item.label : undefined"
                        class="sidebar-item flex align-items-center border-none cursor-pointer w-full border-round transition-colors transition-duration-150"
                        :class="[
                            isActive(item.to) ? 'sidebar-item--active' : '',
                            sidebarCollapsed ? 'justify-content-center p-2' : 'gap-3 p-2'
                        ]" @click="navigate(item.to)">
                        <i :class="item.icon" class="flex-shrink-0 text-base"></i>
                        <span v-if="!sidebarCollapsed"
                            class="white-space-nowrap overflow-hidden text-overflow-ellipsis text-lg">{{ item.label }}</span>
                    </button>
                </template>
            </nav>
            <div class="border-top-1 surface-border p-2 flex-shrink-0 flex"
                :class="sidebarCollapsed ? 'justify-content-center' : 'justify-content-end'">
                <Button :icon="sidebarCollapsed ? 'pi pi-chevron-right' : 'pi pi-chevron-left'" text rounded
                    size="small" @click="sidebarCollapsed = !sidebarCollapsed" />
            </div>
        </aside>
        -->

        <!-- OPCIÓN 2 (activa) — Sidebar con fondo azul marino fijo (#0f2944) -->
        <aside
            class="hidden md:flex flex-column flex-shrink-0 h-screen overflow-hidden transition-all transition-duration-200 sidebar-dark"
            :style="{ width: sidebarCollapsed ? '4rem' : '14rem' }">
            <!-- Marca -->
            <div class="flex align-items-center p-3 flex-shrink-0 sidebar-dark__header"
                :class="sidebarCollapsed ? 'justify-content-center' : 'gap-2'" style="height: 3.5rem">
                <i class="pi pi-shield text-xl flex-shrink-0" style="color: #90caf9"></i>
                <span v-if="!sidebarCollapsed"
                    class="font-bold text-xl white-space-nowrap overflow-hidden" style="color: #90caf9">HBS</span>
            </div>

            <!-- Ítems de navegación -->
            <nav class="flex-grow-1 flex flex-column p-2 overflow-y-auto" style="gap: 0">
                <template v-for="group in menuGroups" :key="group.label">
                    <!-- Cabecera de grupo (solo cuando el sidebar está expandido) -->
                    <div v-if="!sidebarCollapsed" class="px-2 pt-3 pb-1">
                        <span class="text-base font-bold uppercase" style="color: rgba(255,255,255,0.45)">{{ group.label }}</span>
                    </div>
                    <!-- Divisor fino cuando está colapsado -->
                    <div v-else class="my-2 mx-2" style="border-top: 1px solid rgba(255,255,255,0.15)"></div>

                    <button v-for="item in group.items" :key="item.label"
                        v-tooltip.right="sidebarCollapsed ? item.label : undefined"
                        class="sidebar-item flex align-items-center border-none cursor-pointer w-full border-round transition-colors transition-duration-150"
                        :class="[
                            isActive(item.to) ? 'sidebar-item--active' : '',
                            sidebarCollapsed ? 'justify-content-center p-2' : 'gap-3 p-2'
                        ]" @click="navigate(item.to)">
                        <i :class="item.icon" class="flex-shrink-0 text-base"></i>
                        <span v-if="!sidebarCollapsed"
                            class="white-space-nowrap overflow-hidden text-overflow-ellipsis text-base">{{ item.label }}</span>
                    </button>
                </template>
            </nav>

            <!-- Botón colapsar -->
            <div class="p-2 flex-shrink-0 flex sidebar-dark__footer"
                :class="sidebarCollapsed ? 'justify-content-center' : 'justify-content-end'">
                <Button :icon="sidebarCollapsed ? 'pi pi-chevron-right' : 'pi pi-chevron-left'" text rounded
                    size="small" style="color: rgba(255,255,255,0.6)" @click="sidebarCollapsed = !sidebarCollapsed" />
            </div>
        </aside>

        <!-- Columna derecha: header + contenido -->
        <div class="flex flex-column flex-grow-1 overflow-hidden">
            <header class="flex align-items-center justify-content-between p-3 shadow-1 flex-shrink-0 z-4 surface-card"
                style="height: 3.5rem">
                <Button icon="pi pi-bars" @click="onHamburgerClick" text />
                <!-- Título solo visible en mobile -->
                <span class="font-bold text-xl flex md:hidden">HBS</span>
                <Button icon="pi pi-user" @click="visibleRight = true" text />
            </header>

            <main class="flex-grow-1 p-3 md:p-4 overflow-y-auto surface-ground">
                <slot />
            </main>
        </div>

        <!-- Drawer de ajustes (derecha) -->
        <Drawer v-model:visible="visibleRight" header="Ajustes de Interfaz" position="right" class="w-full md:w-20rem">
            <div class="p-3 flex flex-column gap-4">

                <!-- Datos del usuario -->
                <div class="flex align-items-center gap-3 p-3 border-round surface-100">
                    <Avatar label="U" shape="circle" size="large" class="flex-shrink-0" />
                    <div class="overflow-hidden">
                        <div class="font-bold text-900 white-space-nowrap overflow-hidden text-overflow-ellipsis">User</div>
                        <div class="text-500 text-sm white-space-nowrap overflow-hidden text-overflow-ellipsis">
                            user@aseguradora.com</div>
                        <Tag value="Analista" severity="info" class="mt-1" />
                    </div>
                </div>

                <Divider class="my-0" />

                <!-- Color del tema -->
                <div>
                    <span class="font-medium text-700 block mb-3">Color del Tema</span>
                    <div class="flex gap-2 flex-wrap">
                        <button v-for="swatch in colorSwatches" :key="swatch.name" :title="swatch.label"
                            :style="{ backgroundColor: swatch.color, width: '2rem', height: '2rem' }"
                            class="border-circle border-none cursor-pointer flex align-items-center justify-content-center p-0"
                            @click="config.primaryColor = swatch.name">
                            <i v-if="config.primaryColor === swatch.name" class="pi pi-check"
                                style="color: white; font-size: 0.75rem; font-weight: 700"></i>
                        </button>
                    </div>
                </div>

                <Divider class="my-0" />

                <!-- Tema de componentes -->
                <div>
                    <span class="font-medium text-700 block mb-3">Tema de Componentes</span>
                    <div class="flex gap-2">
                        <button v-for="t in themeOptions" :key="t.value"
                            class="flex-1 py-2 border-round border-1 cursor-pointer text-sm font-medium transition-colors transition-duration-150"
                            :class="config.theme === t.value
                                ? 'border-primary bg-primary text-white'
                                : 'border-300 surface-100 text-700 hover:surface-200'"
                            @click="config.theme = t.value">
                            {{ t.label }}
                        </button>
                    </div>
                </div>

                <Divider class="my-0" />

                <!-- Superficie -->
                <div>
                    <span class="font-medium text-700 block mb-3">Superficie</span>
                    <div class="flex gap-2">
                        <button v-for="s in surfaceOptions" :key="s.value" :title="s.label"
                            :style="{ backgroundColor: s.color, width: '2rem', height: '2rem' }"
                            class="border-circle cursor-pointer flex align-items-center justify-content-center p-0 transition-all transition-duration-150"
                            :class="config.surface === s.value ? 'surface-active-ring' : 'border-none'"
                            @click="config.surface = s.value">
                            <i v-if="config.surface === s.value" class="pi pi-check"
                                :style="{ color: s.checkColor, fontSize: '0.75rem', fontWeight: 700 }"></i>
                        </button>
                    </div>
                </div>

                <Divider class="my-0" />

                <!-- Tipo de fuente 
                <div>
                    <span class="font-medium text-700 block mb-3">Tipo de Fuente</span>
                    <div class="flex flex-column gap-1">
                        <button v-for="f in fontFamilyOptions" :key="f.value"
                            class="text-left px-3 py-2 border-round border-1 cursor-pointer transition-colors transition-duration-150"
                            :class="config.fontFamily === f.value
                                ? 'border-primary bg-primary text-white'
                                : 'border-300 surface-100 text-700'"
                            :style="{ fontFamily: f.preview }"
                            @click="config.fontFamily = f.value">
                            {{ f.label }}
                            <span class="text-xs ml-2 opacity-60">Aa Bb Cc</span>
                        </button>
                    </div>
                </div>

                <Divider class="my-0" />-->

                <!-- Tamaño de fuente 
                <div>
                    <span class="font-medium text-700 block mb-3">Tamaño de Fuente</span>
                    <div class="flex gap-2">
                        <button v-for="s in fontSizeOptions" :key="s.value"
                            class="flex-1 py-2 border-round border-1 cursor-pointer transition-colors transition-duration-150"
                            :class="config.fontSize === s.value
                                ? 'border-primary bg-primary text-white'
                                : 'border-300 surface-100 text-700'"
                            :style="{ fontSize: s.size }"
                            @click="config.fontSize = s.value">
                            {{ s.label }}
                        </button>
                    </div>
                </div>

                <Divider class="my-0" />-->

                <!-- Modo Oscuro -->
                <div class="flex justify-content-between align-items-center">
                    <span>Modo Oscuro</span>
                    <ToggleButton v-model="config.darkMode" onLabel="Encendido" offLabel="Apagado" onIcon="pi pi-moon"
                        offIcon="pi pi-sun" />
                </div>

                <Divider class="my-0" />

                <!-- Cerrar Sesión -->
                <Button label="Cerrar Sesión" icon="pi pi-sign-out" severity="danger" outlined class="w-full"
                    @click="handleLogout" />

            </div>
        </Drawer>

        <ChatWidget />
    </div>
</template>

<style scoped>
/* ============================================================
   ESTILOS DEL SIDEBAR
   ─ OPCIÓN 1 (comentada): tokens del tema PrimeVue.
     Se adapta automáticamente al tema claro/oscuro y al color
     primario seleccionado. No requiere clases .sidebar-dark.
   ─ OPCIÓN 2 (activa): fondo azul marino fijo.
     Color estático, independiente del tema.
   Descomenta la opción deseada y comenta la otra.
   ============================================================ */

/* OPCIÓN 1 — Tokens del tema PrimeVue
.sidebar-item {
    background: transparent;
    color: var(--p-text-color);
}
.sidebar-item:hover:not(.sidebar-item--active) {
    background: var(--p-surface-hover);
}
.sidebar-item--active {
    background: var(--p-primary-color);
    color: var(--p-primary-contrast-color);
}
*/

/* OPCIÓN 2 (activa) — Fondo azul marino fijo (#0f2944) */
.sidebar-dark {
    background-color: #0f2944;
    border-right: 1px solid rgba(255, 255, 255, 0.08);
}

.sidebar-dark__header {
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.sidebar-dark__footer {
    border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.sidebar-item {
    background: transparent;
    color: rgba(255, 255, 255, 0.75);
}

.sidebar-item:hover:not(.sidebar-item--active) {
    background: rgba(255, 255, 255, 0.08);
    color: #ffffff;
}

.sidebar-item--active {
    background: rgba(144, 202, 249, 0.2);
    color: #90caf9;
}



/* Anillo de selección para botones de superficie */
.surface-active-ring {
    outline: 2px solid var(--p-primary-color);
    outline-offset: 2px;
    border: none;
}
</style>
