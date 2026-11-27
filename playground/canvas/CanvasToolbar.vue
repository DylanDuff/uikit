<script setup lang="ts">
/* A floating toolbar pill pinned to a corner or the top or bottom centre of the canvas. */
defineProps<{ position: "top-start" | "top-center" | "bottom-start" | "bottom-center" | "bottom-end"; label: string }>()
</script>

<template>
  <div class="canvas-toolbar canvas-no-pan" :data-position="position" role="toolbar" :aria-label="label">
    <slot />
  </div>
</template>
