<script setup lang="ts">
import { useReducedMotion } from "./motion"

/* The kit's reduced-motion reset collapses every transition, so previews jump to their end. */
const reduced = useReducedMotion()
</script>

<template>
  <p v-if="reduced" class="motion-note">
    Reduced motion is on, so the kit collapses every transition and these previews jump straight to their end.
  </p>
</template>
