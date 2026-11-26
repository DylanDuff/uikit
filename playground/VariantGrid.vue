<script setup lang="ts">
import type { Component } from "vue"
import type { ComponentMeta } from "@uikit/components/meta"

/*
 * Renders every size × variant combination a component's meta declares.
 * New variants added to a *.meta.ts file appear here automatically.
 */
const props = defineProps<{ component: Component; meta: ComponentMeta }>()

const label = props.meta.name.charAt(0).toUpperCase() + props.meta.name.slice(1)
</script>

<template>
  <div class="variant-grid" :style="{ '--variant-columns': meta.variants.length }">
    <span />
    <code v-for="variant in meta.variants" :key="variant" class="variant-grid-heading">{{ variant }}</code>
    <template v-for="size in meta.sizes" :key="size">
      <code class="variant-grid-heading">{{ size }}</code>
      <div v-for="variant in meta.variants" :key="variant" class="variant-grid-cell">
        <component :is="component" :variant="variant" :size="size">
          <slot :variant="variant" :size="size">{{ label }}</slot>
        </component>
      </div>
    </template>
  </div>
</template>
