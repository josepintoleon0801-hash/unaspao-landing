<script setup lang="ts">
import type { PolishSection } from '../data/polishThemes';

defineProps<{
    sections: PolishSection[];
    activeIndex: number;
}>();

const emit = defineEmits<{ select: [index: number] }>();
</script>

<template>
    <nav aria-label="Navegación principal" class="z-30 flex justify-center px-4 pb-5">
        <div class="glass-dark inline-flex items-center gap-1 rounded-full p-1.5">
            <button
                v-for="(sec, idx) in sections"
                :key="sec.id"
                type="button"
                class="flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-300"
                :class="activeIndex === idx ? 'bg-white text-[#141218] shadow-sm' : 'text-white/70 hover:bg-white/10 hover:text-white'"
                @click="emit('select', idx)"
            >
                <span
                    class="h-2 w-2 rounded-full transition-transform duration-300"
                    :class="activeIndex === idx ? 'scale-110' : 'opacity-80'"
                    :style="{ backgroundColor: sec.color }"
                />
                <span>{{ sec.label }}</span>
            </button>
        </div>
    </nav>
</template>
