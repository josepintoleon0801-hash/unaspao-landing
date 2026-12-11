<script setup lang="ts">
import type { PublicCatalogResponse } from '../composables/useStudioCatalog';

defineProps<{
    accentColor: string;
    loading: boolean;
    error: string | null;
    isConfigured: boolean;
    catalog: PublicCatalogResponse | null;
    whatsappLink: (serviceName?: string) => string;
}>();

const lengthLabels: Record<string, string> = {
    short: 'Corto',
    medium: 'Medio',
    long: 'Largo',
    xl: 'XL',
};
</script>

<template>
    <div class="mx-auto flex h-full w-full max-w-6xl flex-col justify-center px-4 sm:px-6">
        <div class="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
                <p class="text-[10px] font-semibold tracking-[0.22em] uppercase" :style="{ color: accentColor }">
                    Catálogo sincronizado en vivo
                </p>
                <h2 class="font-editorial mt-1 text-3xl text-white sm:text-4xl">Servicios y Precios</h2>
            </div>
            <span v-if="catalog" class="glass-pill rounded-full px-3.5 py-1.5 text-[11px] font-semibold text-white/80">
                {{ catalog.studio.name }} · {{ catalog.studio.currency_code }}
            </span>
        </div>

        <div v-if="!isConfigured" class="glass-dark rounded-[26px] p-8 text-center">
            <p class="text-sm font-semibold text-white">Catálogo listo para conectar con Uñaspao</p>
            <p class="mx-auto mt-1.5 max-w-lg text-xs text-white/70">
                Pega tu enlace <strong>API Landing</strong> de Render en
                <code class="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[11px] text-white">VITE_STUDIO_CATALOG_URL</code>
                y aquí aparecerán automáticamente tus servicios y precios actualizados.
            </p>
        </div>

        <div v-else-if="loading" class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div v-for="i in 3" :key="i" class="glass-dark h-40 animate-pulse rounded-[24px] p-6" />
        </div>

        <div v-else-if="error" class="glass-dark rounded-[26px] p-8 text-center">
            <p class="text-sm text-white">{{ error }}</p>
            <a :href="whatsappLink()" target="_blank" rel="noopener noreferrer" class="mt-4 inline-flex rounded-2xl bg-white px-5 py-2.5 text-xs font-bold text-[#141218]">
                Consultar por WhatsApp →
            </a>
        </div>

        <div v-else-if="catalog && catalog.services.length > 0" class="dark-scroll grid max-h-[58vh] gap-4 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-3">
            <article
                v-for="svc in catalog.services"
                :key="svc.ulid"
                class="glass-dark flex flex-col justify-between rounded-[24px] p-5 transition hover:-translate-y-0.5 hover:border-white/30"
            >
                <div>
                    <div class="flex items-start justify-between gap-2">
                        <h3 class="text-base font-bold text-white">{{ svc.name }}</h3>
                        <span class="shrink-0 rounded-full bg-white/12 px-2.5 py-0.5 text-[10px] font-semibold text-white/90">
                            {{ lengthLabels[svc.length_variant] ?? svc.length_variant }}
                        </span>
                    </div>
                    <p class="mt-1 text-xs text-white/60">Duración estimada: {{ svc.duration_minutes }} min</p>
                </div>

                <div class="mt-5 flex items-end justify-between border-t border-white/10 pt-3.5">
                    <div>
                        <p class="text-[10px] tracking-wider text-white/50 uppercase">Inversión</p>
                        <p v-if="svc.public_price !== null" class="text-2xl font-bold text-white tabular-nums">
                            {{ catalog.studio.currency_symbol }}{{ svc.public_price }}
                            <span class="text-xs font-normal text-white/60">{{ catalog.studio.currency_code }}</span>
                        </p>
                        <p v-else class="text-xs font-semibold" :style="{ color: accentColor }">Consultar precio</p>
                    </div>
                    <a
                        :href="whatsappLink(svc.name)"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="rounded-xl bg-white px-3.5 py-2 text-xs font-bold text-[#141218] transition hover:bg-white/90"
                    >
                        Agendar →
                    </a>
                </div>
            </article>
        </div>

        <div v-else class="glass-dark rounded-[26px] p-8 text-center text-xs text-white/75">
            Aún no hay servicios publicados. Escríbenos por WhatsApp para consultar disponibilidad.
        </div>
    </div>
</template>
