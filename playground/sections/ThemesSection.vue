<script setup lang="ts">
import { computed } from "vue"
import { themes } from "@uikit/components/theme"
import { currentPhoto, imageUrl } from "../backdrop/photos"
import ThemeSample from "./ThemeSample.vue"

/*
 * The three themes side by side, whatever the page's: the same card
 * pinned to light, dark and glass with [data-theme]. Each stands on its
 * own theme's page; glass stands on the current backdrop photo (shuffled
 * from the theme toolbar in glass) so it has something to frost.
 */
// The stage is about 400px wide: 960 covers it at 2x.
const photo = computed(() => `url("${imageUrl(currentPhoto.value, 960)}")`)
</script>

<template>
  <div class="theme-columns">
    <div v-for="theme in themes" :key="theme" class="theme-column">
      <code class="theme-column-title">theme="{{ theme }}"</code>
      <div
        class="theme-stage"
        :data-theme="theme === 'glass' ? undefined : theme"
        :data-photo="theme === 'glass' || undefined"
        :style="theme === 'glass' ? { backgroundImage: photo } : undefined"
      >
        <ThemeSample :theme="theme" />
      </div>
    </div>
  </div>
</template>
