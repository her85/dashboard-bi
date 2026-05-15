import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useLoadingStore = defineStore('loading', () => {
  const loading = ref(false);
  const startAt = ref<number | null>(null);
  const minVisibleMs = ref(1000); // mínimo visible en ms (ajustable)

  function show() {
    if (!loading.value) {
      loading.value = true;
      startAt.value = Date.now();
    }
  }

  function hide() {
    if (!loading.value) return;
    const now = Date.now();
    const elapsed = startAt.value ? now - startAt.value : Number.POSITIVE_INFINITY;
    const remaining = Math.max(0, minVisibleMs.value - elapsed);
    if (remaining > 0) {
      setTimeout(() => {
        loading.value = false;
        startAt.value = null;
      }, remaining);
    } else {
      loading.value = false;
      startAt.value = null;
    }
  }

  function setMin(ms: number) {
    minVisibleMs.value = ms;
  }

  return { loading, show, hide, setMin, minVisibleMs };
});
