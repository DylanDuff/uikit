<script setup lang="ts">
import ButtonSection from "./sections/ButtonSection.vue"
import ThemeSwitcher from "./ThemeSwitcher.vue"
import TokenSection from "./sections/TokenSection.vue"
</script>

<template>
  <main class="playground">
    <header class="playground-header">
      <h1>uikit</h1>
      <ThemeSwitcher />
    </header>
    <TokenSection />
    <ButtonSection />
  </main>
</template>
