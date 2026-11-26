<script setup lang="ts">
import { Button } from "@ui-sdk/vue/button"

/*
 * Thin wrapper over UI SDK's Button. Behaviour (pending, disabled, link
 * rendering, a11y) comes from UI SDK; this adds only styling hooks.
 * All other props, attrs and @click fall through to Button.
 */
withDefaults(
  defineProps<{
    variant?: "primary" | "secondary" | "ghost" | "danger"
    size?: "sm" | "md" | "lg"
  }>(),
  { variant: "primary", size: "md" }
)
</script>

<template>
  <Button class="ui-button" :data-variant="variant" :data-size="size">
    <template v-if="$slots.render" #render="slotProps">
      <slot name="render" v-bind="slotProps" />
    </template>
    <template #default="slotProps">
      <span class="ui-button-spinner" data-show="pending" aria-hidden="true" />
      <slot v-bind="slotProps" />
    </template>
  </Button>
</template>
