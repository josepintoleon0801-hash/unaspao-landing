<script setup lang="ts">
defineProps<{
    studioName: string;
    bookingUrl: string;
    instagramUrl: string;
}>();
</script>

<template>
    <header class="sticky top-0 z-40 px-4 pt-4 sm:px-6">
        <div class="card-luxe mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 sm:px-5">
            <a href="#inicio" class="flex items-center gap-3">
                <img src="/images/paola-logo.jpg" alt="Uñaspao" class="h-10 w-10 rounded-2xl object-cover ring-1 ring-brand-200" />
                <div class="leading-tight">
                    <p class="font-display text-sm font-bold tracking-tight text-ink">Uñaspao</p>
                    <p class="text-[10px] font-semibold tracking-[0.16em] text-brand-500 uppercase">by Paola Hernández</p>
                </div>
            </a>

            <nav class="hidden items-center gap-6 text-xs font-semibold text-muted md:flex">
                <a href="#servicios" class="transition hover:text-ink">Servicios y Precios</a>
                <a href="#paola" class="transition hover:text-ink">Sobre Paola</a>
                <a :href="instagramUrl" target="_blank" rel="noopener noreferrer" class="transition hover:text-ink">@unaspao13</a>
            </nav>

            <a :href="bookingUrl" target="_blank" rel="noopener noreferrer" class="btn-velvet rounded-2xl px-4 py-2.5 text-xs font-semibold">
                Agendar cita
            </a>
        </div>
    </header>
</template>
