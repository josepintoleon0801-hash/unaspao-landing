<script setup lang="ts">
defineProps<{
    accentColor: string;
    bookingUrl: string;
    instagramUrl: string;
}>();

const policies = [
    {
        title: 'Reserva y puntualidad',
        detail: 'Tolerancia máxima de 15 minutos. Si necesitas reprogramar, avísanos al menos 24 horas antes.',
    },
    {
        title: 'Mantenimiento recomendado',
        detail: 'Cada 21 días para cuidar la estructura y la salud de tu uña natural.',
    },
    {
        title: 'Diseño personalizado',
        detail: 'Envía tu foto de referencia por WhatsApp al agendar para preparar tus tonos y cristales.',
    },
];
</script>

<template>
    <div class="mx-auto flex h-full w-full max-w-6xl flex-col justify-center px-4 sm:px-6">
        <div class="grid items-center gap-5 lg:grid-cols-12">
            <!-- Policies -->
            <div class="glass-dark rounded-[28px] p-6 sm:p-8 lg:col-span-7">
                <p class="text-[10px] font-semibold tracking-[0.22em] uppercase" :style="{ color: accentColor }">
                    Información importante
                </p>
                <h2 class="font-editorial mt-1 text-3xl text-white sm:text-4xl">Políticas de Cita</h2>

                <div class="mt-5 space-y-4">
                    <div
                        v-for="(item, idx) in policies"
                        :key="item.title"
                        class="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-4"
                    >
                        <span
                            class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold text-[#141218]"
                            :style="{ backgroundColor: accentColor }"
                        >
                            {{ idx + 1 }}
                        </span>
                        <div>
                            <p class="text-sm font-bold text-white">{{ item.title }}</p>
                            <p class="mt-0.5 text-xs leading-relaxed text-white/70">{{ item.detail }}</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Hours, Location & Direct Booking -->
            <div class="glass-dark flex flex-col justify-between rounded-[28px] p-6 sm:p-8 lg:col-span-5">
                <div>
                    <p class="text-[10px] font-semibold tracking-[0.22em] uppercase" :style="{ color: accentColor }">
                        Horarios y Estudio
                    </p>
                    <h3 class="font-editorial mt-1 text-2xl text-white">Reserva con Paola</h3>

                    <div class="mt-5 space-y-3 text-xs text-white/80">
                        <div class="flex justify-between border-b border-white/10 pb-2.5">
                            <span class="text-white/55">Lunes a Sábado</span>
                            <span class="font-semibold text-white">9:00 AM — 6:00 PM</span>
                        </div>
                        <div class="flex justify-between border-b border-white/10 pb-2.5">
                            <span class="text-white/55">Atención</span>
                            <span class="font-semibold text-white">Solo con cita previa</span>
                        </div>
                        <div class="flex justify-between pb-1">
                            <span class="text-white/55">Instagram</span>
                            <a :href="instagramUrl" target="_blank" rel="noopener noreferrer" class="font-semibold text-white underline">
                                @unaspao13
                            </a>
                        </div>
                    </div>
                </div>

                <div class="mt-6 space-y-2.5">
                    <a
                        :href="bookingUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="flex w-full items-center justify-center rounded-2xl bg-white py-3.5 text-xs font-bold text-[#141218] transition hover:bg-white/90"
                    >
                        Agendar mi cita por WhatsApp →
                    </a>
                    <p class="text-center text-[11px] text-white/50">
                        Uñaspao by Paola Hernández · Hecho por
                        <a href="https://www.alcestech.dev/" target="_blank" rel="noopener noreferrer" class="text-white/80 underline">alcestech.dev</a>
                    </p>
                </div>
            </div>
        </div>
    </div>
</template>
