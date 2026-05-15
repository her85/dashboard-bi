<script setup lang="ts">
import { ref } from 'vue';
import { RouterView, useRoute, useRouter } from 'vue-router';
import MainLayout from './layouts/MainLayout.vue';
import GlobalLoader from '@/components/GlobalLoader.vue';

const route = useRoute();
const router = useRouter();

// Evita el flash del layout antes de que el router resuelva la primera navegación
const isReady = ref(false);
router.isReady().then(() => { isReady.value = true; });
</script>

<template>
    <GlobalLoader />
    <template v-if="isReady">
        <!-- Las rutas con meta.noLayout (ej: Login) se renderizan sin MainLayout -->
        <template v-if="route.meta.noLayout">
            <RouterView />
        </template>
        <MainLayout v-else>
            <RouterView />
        </MainLayout>
    </template>
</template>

<style>
/* Reset básico para que el layout ocupe todo el alto */
body {
    margin: 0;
    font-family: var(--font-family);
}
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
