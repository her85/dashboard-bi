<!--
╔══════════════════════════════════════════════════════════════════════════════╗
║  TEMPLATE GENÉRICO DE LAYOUT — claims-app                                    ║
║                                                                              ║
║  Cómo usar este template:                                                    ║
║  1. Copia este archivo como tu nuevo layout, ej: AdminLayout.vue             ║
║  2. Reemplaza todos los textos marcados con  ← CAMBIAR                       ║
║  3. Ajusta menuGroups con los ítems y rutas de tu aplicación                 ║
║  4. Elige el estilo del sidebar: OPCIÓN 1 (tema PrimeVue) u OPCIÓN 2 (fijo) ║
║  5. Registra el layout en el router si es necesario                          ║
╚══════════════════════════════════════════════════════════════════════════════╝

  Estructura del layout:
  ┌──────────────────────────────────────────────────┐
  │  <aside> Sidebar desktop (colapsable)             │
  │  <div>                                            │
  │    <header> Topbar (hamburger + título + avatar)  │
  │    <main> <slot /> (contenido de la vista)        │
  │  </div>                                           │
  │  <Drawer> Mobile nav drawer                       │
  │  <Drawer> Panel de ajustes (derecha)              │
  └──────────────────────────────────────────────────┘
-->

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useToast } from 'primevue/usetoast';

const toast = useToast();
const router = useRouter();
const route = useRoute();
const sidebarCollapsed = ref(false);
const mobileDrawerVisible = ref(false);
const settingsDrawerVisible = ref(false);

// ── MENÚ ────────────────────────────────────────────────────────────────────
// ← CAMBIAR: define tus grupos e ítems de navegación
const menuGroups = [
    {
        label: 'General',          // ← CAMBIAR: nombre del grupo
        items: [
            { label: 'Inicio', icon: 'pi pi-home', to: '/' }, // ← CAMBIAR
        ],
    },
    {
        label: 'Módulos',          // ← CAMBIAR
        items: [
            { label: 'Módulo 1', icon: 'pi pi-box',    to: '/modulo-1' }, // ← CAMBIAR
            { label: 'Módulo 2', icon: 'pi pi-folder', to: '/modulo-2' }, // ← CAMBIAR
        ],
    },
    {
        label: 'Sistema',          // ← CAMBIAR
        items: [
            { label: 'Configuración', icon: 'pi pi-cog', to: '/configuracion' }, // ← CAMBIAR
        ],
    },
];

// ── HELPERS ──────────────────────────────────────────────────────────────────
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
    settingsDrawerVisible.value = false;
    toast.add({ severity: 'info', summary: 'Sesión cerrada', detail: 'Has cerrado sesión correctamente.', life: 3000 });
}
</script>

<template>
    <div class="flex h-screen overflow-hidden surface-ground">
        <Toast />

        <!-- ── MOBILE NAV DRAWER ──────────────────────────────────────────────── -->
        <Drawer v-model:visible="mobileDrawerVisible" header="Módulos" class="w-full"> <!-- ← CAMBIAR: header -->
            <nav class="flex flex-column gap-1 p-2">
                <template v-for="group in menuGroups" :key="group.label">
                    <div class="px-2 pt-3 pb-1">
                        <span class="text-xs font-bold uppercase text-400 tracking-widest">{{ group.label }}</span>
                    </div>
                    <button v-for="item in group.items" :key="item.label"
                        class="sidebar-item flex align-items-center gap-3 p-3 border-round border-none cursor-pointer w-full text-left"
                        :class="isActive(item.to) ? 'sidebar-item--active' : ''"
                        @click="navigate(item.to)">
                        <i :class="item.icon" class="text-lg"></i>
                        <span>{{ item.label }}</span>
                    </button>
                </template>
            </nav>
        </Drawer>

        <!-- ── DESKTOP SIDEBAR ────────────────────────────────────────────────── -->
        <!--
             OPCIÓN 1 (comentada): usa tokens del tema PrimeVue (surface-card /
             text-primary). Se adapta al tema claro/oscuro automáticamente.
             Descomentar este bloque y comentar OPCIÓN 2.

        <aside
            class="hidden md:flex flex-column flex-shrink-0 h-screen overflow-hidden border-right-1 surface-border surface-card transition-all transition-duration-200"
            :style="{ width: sidebarCollapsed ? '4rem' : '14rem' }">
            <div class="flex align-items-center p-3 border-bottom-1 surface-border flex-shrink-0"
                :class="sidebarCollapsed ? 'justify-content-center' : 'gap-2'" style="height: 3.5rem">
                <i class="pi pi-shield text-primary text-xl flex-shrink-0"></i>
                <span v-if="!sidebarCollapsed"
                    class="font-bold text-primary white-space-nowrap overflow-hidden">App Name</span>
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
                            class="white-space-nowrap overflow-hidden text-overflow-ellipsis text-sm">{{ item.label }}</span>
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

        <!-- OPCIÓN 2 (activa) — Fondo azul marino fijo (#0f2944) -->
        <aside
            class="hidden md:flex flex-column flex-shrink-0 h-screen overflow-hidden transition-all transition-duration-200 sidebar-dark"
            :style="{ width: sidebarCollapsed ? '4rem' : '14rem' }">

            <!-- Marca -->
            <div class="flex align-items-center p-3 flex-shrink-0 sidebar-dark__header"
                :class="sidebarCollapsed ? 'justify-content-center' : 'gap-2'" style="height: 3.5rem">
                <i class="pi pi-shield text-xl flex-shrink-0" style="color: #90caf9"></i> <!-- ← CAMBIAR: icono -->
                <span v-if="!sidebarCollapsed"
                    class="font-bold white-space-nowrap overflow-hidden" style="color: #90caf9">
                    App Name <!-- ← CAMBIAR: nombre de la app -->
                </span>
            </div>

            <!-- Ítems de navegación -->
            <nav class="flex-grow-1 flex flex-column p-2 overflow-y-auto" style="gap: 0">
                <template v-for="group in menuGroups" :key="group.label">
                    <div v-if="!sidebarCollapsed" class="px-2 pt-3 pb-1">
                        <span class="text-xs font-bold uppercase" style="color: rgba(255,255,255,0.45)">{{ group.label }}</span>
                    </div>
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
                            class="white-space-nowrap overflow-hidden text-overflow-ellipsis text-sm">{{ item.label }}</span>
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

        <!-- ── COLUMNA DERECHA: TOPBAR + CONTENIDO ────────────────────────────── -->
        <div class="flex flex-column flex-grow-1 overflow-hidden">

            <!-- Topbar -->
            <header class="flex align-items-center justify-content-between p-3 shadow-1 flex-shrink-0 z-4 surface-card"
                style="height: 3.5rem">
                <Button icon="pi pi-bars" @click="onHamburgerClick" text />
                <!-- Título solo visible en mobile -->
                <span class="font-bold text-xl flex md:hidden">App Name</span> <!-- ← CAMBIAR -->
                <Button icon="pi pi-user" @click="settingsDrawerVisible = true" text />
            </header>

            <!-- Área de contenido — las vistas se renderizan aquí -->
            <main class="flex-grow-1 p-3 md:p-4 overflow-y-auto surface-ground">
                <slot />
            </main>
        </div>

        <!-- ── PANEL DE AJUSTES (derecha) ────────────────────────────────────── -->
        <Drawer v-model:visible="settingsDrawerVisible" header="Ajustes" position="right" class="w-full md:w-20rem">
            <div class="p-3 flex flex-column gap-4">

                <!-- Datos del usuario ← CAMBIAR con datos reales o store de auth -->
                <div class="flex align-items-center gap-3 p-3 border-round surface-100">
                    <Avatar label="US" shape="circle" size="large" class="flex-shrink-0" /> <!-- ← CAMBIAR: iniciales -->
                    <div class="overflow-hidden">
                        <div class="font-bold text-900 white-space-nowrap overflow-hidden text-overflow-ellipsis">
                            Nombre Usuario <!-- ← CAMBIAR -->
                        </div>
                        <div class="text-500 text-sm white-space-nowrap overflow-hidden text-overflow-ellipsis">
                            usuario@empresa.com <!-- ← CAMBIAR -->
                        </div>
                        <Tag value="Rol" severity="info" class="mt-1" /> <!-- ← CAMBIAR: value y severity -->
                    </div>
                </div>

                <Divider class="my-0" />

                <!-- Cerrar Sesión -->
                <Button label="Cerrar Sesión" icon="pi pi-sign-out" severity="danger" outlined class="w-full"
                    @click="handleLogout" />

            </div>
        </Drawer>
    </div>
</template>

<style scoped>
/* ============================================================
   ESTILOS DEL SIDEBAR
   ─ OPCIÓN 1 (comentada): tokens del tema PrimeVue.
   ─ OPCIÓN 2 (activa): fondo azul marino fijo.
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
    background-color: #0f2944; /* ← CAMBIAR: color base del sidebar */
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
    color: #90caf9; /* ← CAMBIAR: color del ítem activo */
}
</style>
