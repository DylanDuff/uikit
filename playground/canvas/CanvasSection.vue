<script setup lang="ts">
/* A Figma-style section: a framed group placed at fixed world coordinates. */
defineProps<{ title: string; x: number; y: number }>()
</script>

<template>
  <section class="canvas-section" :style="{ left: `${x}px`, top: `${y}px` }" :aria-label="title">
    <h2 class="canvas-section-title">{{ title }}</h2>
    <div class="canvas-section-body canvas-no-pan">
      <slot />
    </div>
  </section>
</template>
