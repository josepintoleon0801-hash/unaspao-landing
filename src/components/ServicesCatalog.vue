<script setup lang="ts">
import type { PublicCatalogResponse } from '../composables/useStudioCatalog';

defineProps<{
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
    <section id="servicios" class="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div class="mb-7 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
            <div>
                <p class="text-[11px] font-semibold tracking-[0.2em] text-brand-500 uppercase">Catálogo en vivo</p>
                <h2 class="mt-1 font-display text-3xl font-bold tracking-tight text-ink">Servicios y Precios</h2>
                <p class="mt-1 text-sm text-muted">
                    Sincronizado directamente con el estudio de Paola Hernández. Elige tu set y agenda por WhatsApp.
                </p>
            </div>
        </div>

        <!-- Not configured notice (helpful during initial Vercel setup) -->
        <div v-if="!isConfigured" class="card-luxe rounded-[26px] p-8 text-center">
            <p class="text-sm font-semibold text-ink">Conecta el catálogo en vivo de Paola</p>
            <p class="mt-1 text-xs text-muted">
                Copia tu enlace <strong>API Landing</strong> desde Uñaspao (Mi cuenta) y pégalo en la variable
                <code class="rounded bg-surface px-1.5 py-0.5 font-mono text-[11px]">VITE_STUDIO_CATALOG_URL</code> en Vercel.
            </p>
        </div>

        <!-- Loading skeletons -->
        <div v-else-if="loading" class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div v-for="i in 3" :key="i" class="card-luxe h-44 animate-pulse rounded-[26px] p-6" />
        </div>

        <!-- Error fallback -->
        <div v-else-if="error" class="card-luxe rounded-[26px] p-8 text-center">
            <p class="text-sm font-semibold text-ink">{{ error }}</p>
            <a :href="whatsappLink()" target="_blank" rel="noopener noreferrer" class="btn-velvet mt-4 inline-flex rounded-2xl px-5 py-2.5 text-xs font-semibold">
                Consultar por WhatsApp →
            </a>
        </div>

        <!-- Live Services Grid -->
        <div v-else-if="catalog && catalog.services.length > 0" class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <article
                v-for="svc in catalog.services"
                :key="svc.ulid"
                class="card-luxe flex flex-col justify-between rounded-[26px] p-6 transition hover:-translate-y-1 hover:border-brand-300"
            >
                <div>
                    <div class="flex items-start justify-between gap-3">
                        <h3 class="font-display text-lg font-bold text-ink">{{ svc.name }}</h3>
                        <span class="shrink-0 rounded-full border border-brand-200 bg-brand-50 px-2.5 py-0.5 text-[11px] font-semibold text-brand-500">
                            {{ lengthLabels[svc.length_variant] ?? svc.length_variant }}
                        </span>
                    </div>
                    <p class="mt-1 text-xs text-muted">Duración aproximada: {{ svc.duration_minutes }} min</p>
                </div>

                <div class="mt-6 flex items-end justify-between border-t border-border/70 pt-4">
                    <div>
                        <p class="text-[10px] font-semibold tracking-wider text-muted uppercase">Inversión</p>
                        <p v-if="svc.public_price !== null" class="font-display text-2xl font-bold text-ink tabular-nums">
                            {{ catalog.studio.currency_symbol }}{{ svc.public_price }}
                            <span class="text-xs font-medium text-muted">{{ catalog.studio.currency_code }}</span>
                        </p>
                        <p v-else class="text-sm font-semibold text-brand-500">Consultar precio</p>
                    </div>

                    <a
                        :href="whatsappLink(svc.name)"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="btn-velvet rounded-2xl px-4 py-2.5 text-xs font-semibold"
                    >
                        Agendar →
                    </a>
                </div>
            </article>
        </div>

        <div v-else class="card-luxe rounded-[26px] p-8 text-center text-sm text-muted">
            Pronto publicaremos nuestros servicios disponibles. Escríbenos por WhatsApp para consultar citas.
        </div>
    </section>
</template>
