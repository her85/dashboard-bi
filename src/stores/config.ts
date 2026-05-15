import { defineStore } from 'pinia';
import { ref, watch } from 'vue';
import { updatePrimaryPalette, usePreset, updateSurfacePalette } from '@primeuix/themes';
import type { Preset } from '@primeuix/themes/types';
import Aura from '@primeuix/themes/aura';
import Lara from '@primeuix/themes/lara';
import Nora from '@primeuix/themes/nora';

const palettes: Record<string, Record<string, string>> = {
    indigo:  { 50:'#eef2ff', 100:'#e0e7ff', 200:'#c7d2fe', 300:'#a5b4fc', 400:'#818cf8', 500:'#6366f1', 600:'#4f46e5', 700:'#4338ca', 800:'#3730a3', 900:'#312e81', 950:'#1e1b4b' },
    emerald: { 50:'#ecfdf5', 100:'#d1fae5', 200:'#a7f3d0', 300:'#6ee7b7', 400:'#34d399', 500:'#10b981', 600:'#059669', 700:'#047857', 800:'#065f46', 900:'#064e3b', 950:'#022c22' },
    violet:  { 50:'#f5f3ff', 100:'#ede9fe', 200:'#ddd6fe', 300:'#c4b5fd', 400:'#a78bfa', 500:'#8b5cf6', 600:'#7c3aed', 700:'#6d28d9', 800:'#5b21b6', 900:'#4c1d95', 950:'#2e1065' },
    rose:    { 50:'#fff1f2', 100:'#ffe4e6', 200:'#fecdd3', 300:'#fda4af', 400:'#fb7185', 500:'#f43f5e', 600:'#e11d48', 700:'#be123c', 800:'#9f1239', 900:'#881337', 950:'#4c0519' },
    amber:   { 50:'#fffbeb', 100:'#fef3c7', 200:'#fde68a', 300:'#fcd34d', 400:'#fbbf24', 500:'#f59e0b', 600:'#d97706', 700:'#b45309', 800:'#92400e', 900:'#78350f', 950:'#451a03' },
    sky:     { 50:'#f0f9ff', 100:'#e0f2fe', 200:'#bae6fd', 300:'#7dd3fc', 400:'#38bdf8', 500:'#0ea5e9', 600:'#0284c7', 700:'#0369a1', 800:'#075985', 900:'#0c4a6e', 950:'#082f49' },
};

// ── PALETAS DE SUPERFICIE ─────────────────────────────────────────────────────
// Las 3 opciones documentadas también en src/assets/styles/main.css (sección 2).
const surfacePalettes: Record<string, Record<string, string>> = {
    // Zinc — blancos limpios y neutrales (por defecto)
    light:  { 0:'#ffffff', 50:'#fafafa', 100:'#f4f4f5', 200:'#e4e4e7', 300:'#d4d4d8', 400:'#a1a1aa', 500:'#71717a', 600:'#52525b', 700:'#3f3f46', 800:'#27272a', 900:'#18181b', 950:'#09090b' },
    // Slate — grises con tinte azulado
    medium: { 0:'#ffffff', 50:'#f8fafc', 100:'#f1f5f9', 200:'#e2e8f0', 300:'#cbd5e1', 400:'#94a3b8', 500:'#64748b', 600:'#475569', 700:'#334155', 800:'#1e293b', 900:'#0f172a', 950:'#020617' },
    // Stone — grises cálidos y profundos
    dark:   { 0:'#fafaf9', 50:'#f5f5f4', 100:'#e7e5e4', 200:'#d6d3d1', 300:'#a8a29e', 400:'#78716c', 500:'#57534e', 600:'#44403c', 700:'#292524', 800:'#1c1917', 900:'#0c0a09', 950:'#030201' },
};

// ── PRESETS DE TEMA ───────────────────────────────────────────────────────────
const themePresets: Record<string, Preset> = {
    aura: Aura, // moderno, redondeado, suave
    lara: Lara, // formal y estructurado
    nora: Nora, // minimalista, outline
};

// ── FUENTES DE GOOGLE (carga bajo demanda) ────────────────────────────────────
// Las familias 'system' no necesitan carga. Las demás inyectan un <link>.
const googleFontUrls: Record<string, string> = {
    inter:  'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap',
    roboto: 'https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap',
    lato:   'https://fonts.googleapis.com/css2?family=Lato:wght@300;400;700&display=swap',
    nunito: 'https://fonts.googleapis.com/css2?family=Nunito:wght@300;400;500;600;700&display=swap',
};

function loadGoogleFont(fontKey: string) {
    if (!googleFontUrls[fontKey]) return;
    const id = `gfont-${fontKey}`;
    if (!document.getElementById(id)) {
        const link = document.createElement('link');
        link.id = id;
        link.rel = 'stylesheet';
        link.href = googleFontUrls[fontKey];
        document.head.appendChild(link);
    }
}

export const useConfigStore = defineStore('config', () => {
    const darkMode     = ref(localStorage.getItem('darkMode') === 'true');
    const primaryColor = ref(localStorage.getItem('primaryColor') || 'indigo');
    const theme        = ref(localStorage.getItem('theme')        || 'aura');
    const surface      = ref(localStorage.getItem('surface')      || 'light');
    const fontFamily   = ref(localStorage.getItem('fontFamily')   || 'inter');
    const fontSize     = ref(localStorage.getItem('fontSize')     || 'normal');

    watch(darkMode, (val) => {
        document.documentElement.classList.toggle('p-dark', val);
        localStorage.setItem('darkMode', val.toString());
    }, { immediate: true });

    // Al cambiar el preset, se re-aplican primary y surface porque
    // usePreset() reemplaza el tema completo, descartando customizaciones previas.
    watch(theme, (val) => {
        const preset = themePresets[val];
        if (preset) {
            usePreset(preset);
            localStorage.setItem('theme', val);
            if (palettes[primaryColor.value])            updatePrimaryPalette(palettes[primaryColor.value]);
            if (surfacePalettes[surface.value]) updateSurfacePalette(surfacePalettes[surface.value]);
        }
    }, { immediate: true });

    watch(primaryColor, (val) => {
        if (palettes[val]) {
            updatePrimaryPalette(palettes[val]);
            localStorage.setItem('primaryColor', val);
        }
    }, { immediate: true });

    watch(surface, (val) => {
        if (surfacePalettes[val]) {
            updateSurfacePalette(surfacePalettes[val]);
            document.documentElement.setAttribute('data-surface', val);
            localStorage.setItem('surface', val);
        }
    }, { immediate: true });

    // Mapa de valores CSS para cada fuente
    const fontFamilyMap: Record<string, string> = {
        inter:  "'Inter', sans-serif",
        roboto: "'Roboto', sans-serif",
        lato:   "'Lato', sans-serif",
        nunito: "'Nunito', sans-serif",
        system: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    };

    watch(fontFamily, (val) => {
        loadGoogleFont(val);
        // Inline style en <html>: máxima prioridad, supera los estilos
        // inyectados en runtime por PrimeVue y PrimeFlex.
        const fontValue = fontFamilyMap[val] ?? fontFamilyMap.inter;
        document.documentElement.style.setProperty('--app-font-family', fontValue);
        document.documentElement.style.fontFamily = fontValue;
        document.documentElement.setAttribute('data-font', val);
        localStorage.setItem('fontFamily', val);
    }, { immediate: true });

    // Mapa de tamaños base
    const fontSizeMap: Record<string, string> = {
        compact:     '13px',
        normal:      '14px',
        comfortable: '16px',
    };

    watch(fontSize, (val) => {
        // Inline style en <html>: escala todos los rem de PrimeFlex y PrimeVue.
        document.documentElement.style.fontSize = fontSizeMap[val] ?? '14px';
        document.documentElement.setAttribute('data-font-size', val);
        localStorage.setItem('fontSize', val);
    }, { immediate: true });

    return { darkMode, primaryColor, theme, surface, fontFamily, fontSize };
});
