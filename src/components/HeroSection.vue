<script setup lang="ts">
defineProps<{
    bookingUrl: string;
    instagramUrl: string;
}>();
</script>

<template>
    <section id="inicio" class="mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6 sm:pt-12">
        <div class="card-luxe grid overflow-hidden rounded-[32px] md:grid-cols-12">
            <!-- Left Editorial Copy -->
            <div class="flex flex-col justify-center p-7 sm:p-12 md:col-span-7">
                <p class="text-[11px] font-semibold tracking-[0.2em] text-brand-500 uppercase">
                    Nail Studio · @unaspao13
                </p>
                <h1 class="mt-3 font-display text-4xl font-bold leading-[1.06] tracking-tight text-ink sm:text-5xl">
                    Arte y precisión en cada set.
                </h1>
                <p class="mt-4 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
                    Diseños exclusivos, técnica impecable y cuidado real para tus manos en el estudio de
                    <strong class="font-semibold text-ink">Paola Hernández</strong>. Explora nuestros servicios actualizados y reserva tu cita en segundos.
                </p>

                <div class="mt-7 flex flex-wrap gap-3">
                    <a href="#servicios" class="btn-velvet inline-flex items-center justify-center rounded-2xl px-6 py-3.5 text-xs font-semibold sm:text-sm">
                        Ver servicios y precios →
                    </a>
                    <a
                        :href="bookingUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="inline-flex items-center justify-center rounded-2xl border border-border bg-brand-50/80 px-6 py-3.5 text-xs font-semibold text-ink transition hover:border-brand-300 hover:bg-brand-100/70 sm:text-sm"
                    >
                        Agendar por WhatsApp
                    </a>
                </div>

                <div class="mt-8 flex flex-wrap gap-2">
                    <span class="rounded-full border border-border bg-surface px-3.5 py-1 text-xs font-medium text-ink">Acrílico & Polygel</span>
                    <span class="rounded-full border border-border bg-surface px-3.5 py-1 text-xs font-medium text-ink">Ojo de Gato & Nail Art</span>
                    <span class="rounded-full border border-border bg-surface px-3.5 py-1 text-xs font-medium text-ink">Mantenimiento</span>
                </div>
            </div>

            <!-- Right Signature Studio Photo -->
            <div class="relative min-h-[320px] overflow-hidden bg-brand-900 md:col-span-5">
                <img
                    src="/images/studio-nails-paola.jpg"
                    alt="Diseño de uñas Uñaspao by Paola Hernández"
                    class="h-full w-full object-cover"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-brand-950/85 via-brand-950/20 to-transparent" />
                <div class="absolute right-5 bottom-5 left-5 flex items-end justify-between text-white">
                    <div>
                        <p class="text-[10px] font-semibold tracking-[0.2em] text-gold-300 uppercase">Uñaspao Studio</p>
                        <p class="font-display text-lg font-bold">Paola Hernández</p>
                    </div>
                    <a
                        :href="instagramUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="rounded-full border border-white/25 bg-black/35 px-3 py-1 text-[11px] font-semibold backdrop-blur-md transition hover:bg-white/20"
                    >
                        @unaspao13
                    </a>
                </div>
            </div>
        </div>
    </section>
</template>
