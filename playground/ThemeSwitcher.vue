<script setup lang="ts">
import { ref, watchEffect } from "vue"
import UiButton from "@uikit/components/UiButton.vue"

type Theme = "light" | "dark"

const themes: Theme[] = ["light", "dark"]
const theme = ref<Theme>("light")

watchEffect(() => {
  document.documentElement.dataset.theme = theme.value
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
