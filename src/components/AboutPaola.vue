<script setup lang="ts">
defineProps<{
    bookingUrl: string;
    instagramUrl: string;
}>();
</script>

<template>
    <section id="paola" class="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div class="card-luxe grid items-center overflow-hidden rounded-[32px] md:grid-cols-12">
            <div class="relative min-h-[300px] overflow-hidden bg-brand-900 md:col-span-5 md:h-full">
                <img
                    src="/images/paola-portrait-hd.jpg"
                    alt="Paola Hernández — Fundadora de Uñaspao"
                    class="h-full w-full object-cover object-top"
                />
            </div>

            <div class="p-7 sm:p-12 md:col-span-7">
                <p class="text-[11px] font-semibold tracking-[0.2em] text-brand-500 uppercase">Fundadora</p>
                <h2 class="mt-2 font-display text-3xl font-bold tracking-tight text-ink">Paola Hernández</h2>
                <p class="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                    En <strong class="font-semibold text-ink">Uñaspao</strong> cada cita es una experiencia dedicada: materiales profesionales,
                    acabados limpios y diseños personalizados que reflejan tu estilo y cuidan la salud de tus uñas naturales.
                </p>

                <div class="mt-6 flex flex-wrap gap-3">
                    <a :href="bookingUrl" target="_blank" rel="noopener noreferrer" class="btn-velvet rounded-2xl px-5 py-3 text-xs font-semibold">
                        Reservar mi cita
                    </a>
                    <a
                        :href="instagramUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="rounded-2xl border border-border bg-white px-5 py-3 text-xs font-semibold text-ink transition hover:border-brand-300 hover:bg-surface"
                    >
                        Ver trabajos en @unaspao13
                    </a>
                </div>
            </div>
        </div>
    </section>
</template>
