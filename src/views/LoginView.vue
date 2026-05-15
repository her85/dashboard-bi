<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

// ── ESTADO DEL FORMULARIO ─────────────────────────────────────────────────────
// ← CAMBIAR: reemplaza con la lógica de autenticación real (API, store, etc.)
const email    = ref('');
const password = ref('');
const loading  = ref(false);
const error    = ref('');

// ── SUBMIT ────────────────────────────────────────────────────────────────────
// ← CAMBIAR: aquí va la llamada al servicio de autenticación
async function handleLogin() {
    error.value = '';
    if (!email.value || !password.value) {
        error.value = 'Por favor completa todos los campos.';
        return;
    }
    loading.value = true;
    // Simulación de delay de red — ELIMINAR en producción
    await new Promise(resolve => setTimeout(resolve, 800));
    loading.value = false;
    // ← CAMBIAR: redirigir según el rol o hacia la ruta guardada
    router.push('/dashboard');
}
</script>

<template>
    <div class="login-page flex align-items-center justify-content-center min-h-screen">

        <!-- Tarjeta central -->
        <div class="login-card surface-card border-round-xl shadow-4 p-5 w-full"
            style="max-width: 26rem">

            <!-- Logo / marca -->
            <div class="flex align-items-center justify-content-center gap-2 mb-5">
                <i class="pi pi-shield text-primary" style="font-size: 2rem"></i>
                <!-- ← CAMBIAR: nombre de la aplicación -->
                <span class="font-bold text-3xl text-primary">Siniestros Pro</span>
            </div>

            <!-- Título -->
            <div class="mb-4">
                <h1 class="text-900 font-bold text-xl m-0">Iniciar sesión</h1>
                <p class="text-500 text-sm mt-1 mb-0">Accede a tu cuenta para continuar</p>
            </div>

            <!-- Formulario -->
            <form class="flex flex-column gap-3" @submit.prevent="handleLogin">

                <!-- Email -->
                <div class="flex flex-column gap-1">
                    <label for="login-email" class="font-medium text-900 text-sm">
                        Correo electrónico
                    </label>
                    <IconField>
                        <InputIcon class="pi pi-envelope" />
                        <InputText
                            id="login-email"
                            v-model="email"
                            type="email"
                            placeholder="usuario@empresa.com"
                            class="w-full"
                            autocomplete="email"
                        />
                    </IconField>
                </div>

                <!-- Contraseña -->
                <div class="flex flex-column gap-1">
                    <div class="flex justify-content-between align-items-center">
                        <label for="login-password" class="font-medium text-900 text-sm">
                            Contraseña
                        </label>
                        <!-- ← CAMBIAR: enlazar con la ruta de recuperación de contraseña -->
                        <a href="#" class="text-primary text-sm no-underline hover:underline">
                            ¿Olvidaste tu contraseña?
                        </a>
                    </div>
                    <IconField>
                        <InputIcon class="pi pi-lock" />
                        <InputText
                            id="login-password"
                            v-model="password"
                            type="password"
                            placeholder="••••••••"
                            class="w-full"
                            autocomplete="current-password"
                        />
                    </IconField>
                </div>

                <!-- Mensaje de error -->
                <div v-if="error"
                    class="flex align-items-center gap-2 p-3 border-round surface-100 border-left-3 border-red-400">
                    <i class="pi pi-exclamation-circle text-red-400 flex-shrink-0"></i>
                    <span class="text-red-600 text-sm">{{ error }}</span>
                </div>

                <!-- Botón submit -->
                <Button
                    type="submit"
                    label="Entrar"
                    icon="pi pi-sign-in"
                    class="w-full mt-1"
                    :loading="loading"
                />

            </form>

            <!-- Pie de tarjeta — ← CAMBIAR o eliminar según necesidades -->
            <Divider />
            <p class="text-center text-500 text-xs m-0">
                ¿No tienes cuenta?
                <a href="#" class="text-primary no-underline hover:underline">Solicitar acceso</a>
            </p>

        </div>
    </div>
</template>

<style scoped>
.login-page {
    background: var(--p-surface-ground, #f4f4f5);
}

/* Fondo decorativo sutil — ← CAMBIAR color si usas otro tema */
.login-page::before {
    content: '';
    position: fixed;
    inset: 0;
    background:
        radial-gradient(ellipse at 20% 50%, rgba(99, 102, 241, 0.08) 0%, transparent 60%),
        radial-gradient(ellipse at 80% 20%, rgba(99, 102, 241, 0.05) 0%, transparent 50%);
    pointer-events: none;
    z-index: 0;
}

.login-card {
    position: relative;
    z-index: 1;
}
</style>
