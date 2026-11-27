<script setup lang="ts">
import { themes } from "@uikit/components/theme"
import ThemeSample from "./ThemeSample.vue"
import ThemeStage from "./ThemeStage.vue"

/*
 * The three themes side by side, whatever the page's: the same card
 * pinned to light, dark and glass with [data-theme]. Each stands on its
 * own theme's page; glass stands on the current backdrop photo (shuffled
 * from the theme toolbar in glass) so it has something to frost.
 */
</script>

<template>
  <div class="theme-columns">
    <div v-for="theme in themes" :key="theme" class="theme-column">
      <code class="theme-column-title">theme="{{ theme }}"</code>
      <!-- About 400px wide: a 960px photo covers it at 2x. -->
      <ThemeStage :theme="theme" :photo-width="960" :pinned="theme !== 'glass'">
        <ThemeSample :theme="theme" />
      </ThemeStage>
    </div>
  </div>
</template>
