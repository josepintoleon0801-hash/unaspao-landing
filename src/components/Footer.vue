<script setup lang="ts">
defineProps<{
    instagramUrl: string;
}>();
</script>

<template>
    <footer class="mt-10 border-t border-border/70 bg-white/60 px-4 py-6 text-center text-xs text-muted backdrop-blur-md">
        <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-2">
            <span class="font-semibold text-ink">Uñaspao</span>
            <span>by Paola Hernández</span>
            <span>·</span>
            <a :href="instagramUrl" target="_blank" rel="noopener noreferrer" class="hover:text-ink hover:underline">@unaspao13</a>
            <span>·</span>
            <span>Hecho por</span>
            <a href="https://www.alcestech.dev/" target="_blank" rel="noopener noreferrer" class="font-semibold text-ink hover:text-brand-500 hover:underline">
                alcestech.dev
            </a>
        </div>
    </footer>
</template>
