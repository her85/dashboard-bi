<script setup lang="ts">
import { ref } from 'vue';

const active = ref(false);
const message = ref('');
const history = ref([{ text: 'Hola, ¿en qué puedo ayudarte hoy?', isBot: true }]);

const send = () => {
    if (!message.value) return;
    history.value.push({ text: message.value, isBot: false });
    message.value = '';
    setTimeout(() => {
        history.value.push({ text: 'EN DESARROLLO', isBot: true });
    }, 600);
};
</script>

<template>
    <div class="fixed bottom-0 right-0 p-4 z-5">
        <Button icon="pi pi-comment" rounded size="large" @click="active = !active" severity="primary" class="shadow-4" />
        
        <Dialog v-model:visible="active" header="Asistente Virtual" :style="{ width: '350px' }" position="bottomright" :modal="false" :draggable="false">
            <div class="flex flex-column gap-3 h-20rem overflow-y-auto p-2">
                <div v-for="(msg, i) in history" :key="i" 
                    :class="['p-2 border-round-lg text-sm max-w-15rem', msg.isBot ? 'bg-neutral-100 align-self-start' : 'bg-primary text-white align-self-end']">
                    {{ msg.text }}
                </div>
            </div>
            <template #footer>
                <div class="flex gap-2 w-full">
                    <InputText v-model="message" class="flex-grow-1" placeholder="Escribe..." @keyup.enter="send" />
                    <Button icon="pi pi-send" @click="send" />
                </div>
            </template>
        </Dialog>
    </div>
</template>