<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { GALLERY_ITEMS, type GalleryItem } from '../data/polishThemes';

defineProps<{
    accentColor: string;
    whatsappLink: (serviceName?: string) => string;
}>();

const activeFilter = ref<'Todos' | 'Cat-Eye' | 'Acrílico' | 'Minimal'>('Todos');
const selectedIndex = ref<number | null>(null);

const filtered = computed(() =>
    activeFilter.value === 'Todos'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.tag === activeFilter.value),
);

const selected = computed<GalleryItem | null>(() =>
    selectedIndex.value !== null ? (filtered.value[selectedIndex.value] ?? null) : null,
);

function openItem(idx: number): void {
    selectedIndex.value = idx;
}

function closeModal(): void {
    selectedIndex.value = null;
}

function stepModal(delta: number): void {
    if (selectedIndex.value === null || filtered.value.length === 0) return;
    selectedIndex.value = (selectedIndex.value + delta + filtered.value.length) % filtered.value.length;
}

function onKeydown(event: KeyboardEvent): void {
    if (selectedIndex.value === null) return;
    if (event.key === 'Escape') closeModal();
    else if (event.key === 'ArrowRight') stepModal(1);
    else if (event.key === 'ArrowLeft') stepModal(-1);
}

onMounted(() => window.addEventListener('keydown', onKeydown));
onUnmounted(() => window.removeEventListener('keydown', onKeydown));
</script>

<template>
    <div class="mx-auto flex h-full w-full max-w-6xl flex-col justify-center px-4 sm:px-6">
        <div class="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
                <p class="text-[10px] font-semibold tracking-[0.22em] uppercase" :style="{ color: accentColor }">
                    Portafolio · @unaspao13
                </p>
                <h2 class="font-editorial mt-1 text-3xl text-white sm:text-4xl">Galería de Diseños</h2>
            </div>

            <div class="flex flex-wrap gap-1.5">
                <button
                    v-for="tab in (['Todos', 'Cat-Eye', 'Acrílico', 'Minimal'] as const)"
                    :key="tab"
                    type="button"
                    class="rounded-full px-3.5 py-1.5 text-xs font-semibold transition"
                    :class="activeFilter === tab ? 'bg-white text-[#141218]' : 'glass-pill text-white/75 hover:text-white'"
                    @click="activeFilter = tab"
                >
                    {{ tab }}
                </button>
            </div>
        </div>

        <div class="dark-scroll grid max-h-[58vh] gap-3.5 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-3">
            <button
                v-for="(item, idx) in filtered"
                :key="item.id"
                type="button"
                class="group relative overflow-hidden rounded-[24px] border border-white/15 bg-black/40 text-left transition duration-300 hover:-translate-y-1 hover:border-white/40"
                @click="openItem(idx)"
            >
                <div class="aspect-[4/3] w-full overflow-hidden">
                    <img
                        :src="item.image"
                        :alt="item.title"
                        class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                </div>
                <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div class="absolute right-4 bottom-3.5 left-4 flex items-end justify-between gap-2">
                    <div>
                        <span class="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-md">
                            {{ item.tag }}
                        </span>
                        <p class="mt-1 text-sm font-bold text-white">{{ item.title }}</p>
                    </div>
                    <span class="text-xs font-semibold text-white/80 group-hover:text-white">Ver →</span>
                </div>
            </button>
        </div>

        <!-- Split-Screen Luxury Editorial Lightbox Modal -->
        <Teleport to="body">
            <Transition name="modal-fade">
                <div
                    v-if="selected && selectedIndex !== null"
                    class="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xl sm:p-6"
                    role="dialog"
                    aria-modal="true"
                    @click.self="closeModal"
                >
                    <div class="modal-card glass-dark relative grid w-full max-w-3xl overflow-hidden rounded-[30px] border border-white/15 md:grid-cols-12">
                        <!-- Close Button -->
                        <button
                            type="button"
                            aria-label="Cerrar"
                            class="absolute top-4 right-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/60 text-sm text-white backdrop-blur-md transition hover:bg-white hover:text-[#141218]"
                            @click="closeModal"
                        >
                            ✕
                        </button>

                        <!-- Left: Full Uncropped Editorial Image + Prev/Next Navigation -->
                        <div class="relative flex items-center justify-center bg-[#07060a] md:col-span-7">
                            <img
                                :key="selected.id"
                                :src="selected.image"
                                :alt="selected.title"
                                class="max-h-[55vh] w-full object-contain md:max-h-[76vh] md:object-cover"
                            />

                            <!-- Prev / Next Arrows -->
                            <button
                                v-if="filtered.length > 1"
                                type="button"
                                aria-label="Anterior"
                                class="absolute left-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/55 text-base text-white backdrop-blur-md transition hover:bg-white hover:text-[#141218]"
                                @click="stepModal(-1)"
                            >
                                ‹
                            </button>
                            <button
                                v-if="filtered.length > 1"
                                type="button"
                                aria-label="Siguiente"
                                class="absolute right-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/55 text-base text-white backdrop-blur-md transition hover:bg-white hover:text-[#141218]"
                                @click="stepModal(1)"
                            >
                                ›
                            </button>
                        </div>

                        <!-- Right: Luxury Editorial Details -->
                        <div class="flex flex-col justify-between p-6 sm:p-8 md:col-span-5">
                            <div>
                                <div class="flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] uppercase">
                                    <span :style="{ color: accentColor }">{{ selected.tag }}</span>
                                    <span class="text-white/30">·</span>
                                    <span class="text-white/55">{{ selectedIndex + 1 }} / {{ filtered.length }}</span>
                                </div>

                                <h3 class="font-editorial mt-3 text-3xl leading-tight text-white">
                                    {{ selected.title }}
                                </h3>

                                <p class="mt-3 text-xs leading-relaxed text-white/75 sm:text-sm">
                                    {{ selected.note }}
                                </p>

                                <div class="mt-5 space-y-2 border-t border-white/10 pt-4 text-[11px] text-white/60">
                                    <p>✓ Personalizable en largo y tono</p>
                                    <p>✓ Atención con cita previa · Paola Hernández</p>
                                </div>
                            </div>

                            <div class="mt-6 space-y-2">
                                <a
                                    :href="whatsappLink(selected.title)"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    class="flex w-full items-center justify-center rounded-2xl bg-white py-3.5 text-xs font-bold text-[#141218] transition hover:bg-white/90"
                                >
                                    Quiero este diseño por WhatsApp →
                                </a>
                                <button
                                    type="button"
                                    class="w-full rounded-2xl border border-white/12 bg-white/5 py-2.5 text-xs font-semibold text-white/75 transition hover:bg-white/10 hover:text-white"
                                    @click="closeModal"
                                >
                                    Seguir viendo galería
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </Transition>
        </Teleport>
    </div>
</template>

<style scoped>
.modal-fade-enter-active,
.modal-fade-leave-active {
    transition: opacity 220ms ease;
}
.modal-fade-enter-active .modal-card,
.modal-fade-leave-active .modal-card {
    transition: transform 280ms cubic-bezier(0.16, 1, 0.3, 1), opacity 220ms ease;
}
.modal-fade-enter-from,
.modal-fade-leave-to {
    opacity: 0;
}
.modal-fade-enter-from .modal-card,
.modal-fade-leave-to .modal-card {
    transform: scale(0.95) translateY(10px);
    opacity: 0;
}
</style>
