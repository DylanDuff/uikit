<script setup lang="ts">
import { ref, watchEffect } from "vue"
import UiButton from "@uikit/components/UiButton.vue"

type Theme = "system" | "light" | "dark"

const themes: Theme[] = ["system", "light", "dark"]
const theme = ref<Theme>("system")

// "system" removes the attribute so color-scheme falls back to the OS.
watchEffect(() => {
  const root = document.documentElement
  if (theme.value === "system") {
    root.removeAttribute("data-theme")
  } else {
    root.dataset.theme = theme.value
  }
})
</script>

<template>
  <div class="playground-row" role="group" aria-label="Theme">
    <UiButton
      v-for="option in themes"
      :key="option"
      size="sm"
      :variant="theme === option ? 'secondary' : 'ghost'"
      :aria-pressed="theme === option"
      @click="theme = option"
    >
      {{ option }}
    </UiButton>
  </div>
</template>
