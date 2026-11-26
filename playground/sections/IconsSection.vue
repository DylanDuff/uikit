<script setup lang="ts">
import UiIcon from "@uikit/components/UiIcon.vue"
import { icons, type IconName } from "@uikit/components/icons"

/* Every icon in the kit's set (src/components/icons.ts), at 2x with its name. */
const names = Object.keys(icons) as IconName[]
</script>

<template>
  <div class="icon-grid">
    <figure v-for="name in names" :key="name" class="icon-tile">
      <span class="icon-tile-glyph">
        <UiIcon :name="name" />
      </span>
      <figcaption class="icon-tile-name">{{ name }}</figcaption>
    </figure>
  </div>
</template>
