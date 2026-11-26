<script setup lang="ts">
/* A floating toolbar pill pinned to a bottom corner of the canvas. */
defineProps<{ position: "start" | "end"; label: string }>()
</script>

<template>
  <div class="canvas-toolbar canvas-no-pan" :data-position="position" role="toolbar" :aria-label="label">
    <slot />
  </div>
</template>
