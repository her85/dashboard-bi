<script setup lang="ts">
import { useRouter } from 'vue-router';

const router = useRouter();
</script>

<template>
    <div class="flex flex-column align-items-center justify-content-center gap-4"
         style="min-height: 70vh; text-align: center;">

        <!-- Código de error -->
        <div class="text-primary font-bold" style="font-size: 8rem; line-height: 1; opacity: 0.15;">
            404
        </div>

        <!-- Ícono -->
        <div style="margin-top: -4rem;">
            <i class="pi pi-exclamation-circle text-primary" style="font-size: 4rem;"></i>
        </div>

        <!-- Mensaje -->
        <div class="flex flex-column gap-2">
            <h1 class="text-900 font-bold text-3xl m-0">Página no encontrada</h1>
            <p class="text-500 text-lg m-0">
                La dirección que buscas no existe o fue movida.
            </p>
        </div>

        <!-- Acciones -->
        <div class="flex gap-3 flex-wrap justify-content-center">
            <Button
                label="Volver atrás"
                icon="pi pi-arrow-left"
                severity="secondary"
                outlined
                @click="router.back()"
            />
            <Button
                label="Ir al inicio"
                icon="pi pi-home"
                @click="router.push('/dashboard')"
            />
        </div>

    </div>
</template>
