<script setup lang="ts">
import { ref, watchEffect } from "vue"
import OptionSwitcher from "./OptionSwitcher.vue"

const themes = ["light", "dark"] as const
const theme = ref<(typeof themes)[number]>("light")

watchEffect(() => {
  document.documentElement.dataset.theme = theme.value
})
</script>

<template>
  <OptionSwitcher v-model="theme" :options="themes" :icons="{ light: 'sun', dark: 'moon' }" label="Theme" />
</template>
