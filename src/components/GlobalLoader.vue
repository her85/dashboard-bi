<template>
  <div v-if="loading" class="global-loader" aria-live="polite" role="status">
    <ProgressSpinner style="width:5rem; height:5rem;" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import ProgressSpinner from 'primevue/progressspinner';
import { useLoadingStore } from '@/stores/loading';

const store = useLoadingStore();
const loading = computed(() => store.loading);
</script>

<style scoped>
.global-loader {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.35);
  z-index: 9999;
}

/* Forzar color y grosor del trazo del spinner (azul oscuro) usando selectors profundos */
.global-loader ::v-deep(.p-progressspinner svg circle),
.global-loader ::v-deep(svg circle),
.global-loader ::v-deep(.p-progressspinner-circle) {
  stroke: var(--p-primary-color, #0f2944) !important;
  stroke-width: 6px !important;
  stroke-linecap: round !important;
  fill: none !important;
  animation: p-progressspinner-dash 1.1s ease-in-out infinite, p-progressspinner-color 4s ease-in-out infinite !important;
}

.global-loader ::v-deep(.p-progressspinner) {
  filter: drop-shadow(0 2px 6px rgba(0,0,0,0.35));
}

/* Acelerar rotación del spinner */
.global-loader ::v-deep(.p-progressspinner-spin) {
  animation: p-progressspinner-rotate 0.9s linear infinite !important;
}

</style>
