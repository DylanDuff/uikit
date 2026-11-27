<script setup lang="ts">
import UiButton from "@uikit/components/UiButton.vue"
import UiTooltip from "@uikit/components/UiTooltip.vue"
import { currentPhoto, photoPage, photographerPage, shufflePhoto, unsplashPage } from "./photos"

/* Credit for the glass backdrop photo, as Unsplash asks, and a shuffle button. */
</script>

<template>
  <div class="photo-credit">
    <UiTooltip content="Shuffle photo" type="label">
      <UiButton size="md" variant="ghost" icon="shuffle" @click="shufflePhoto">Shuffle photo</UiButton>
    </UiTooltip>
    <p class="photo-credit-text">
      <a :href="photoPage(currentPhoto)" target="_blank" rel="noopener">Photo</a> by
      <a :href="photographerPage(currentPhoto)" target="_blank" rel="noopener">{{ currentPhoto.photographer }}</a>
      on <a :href="unsplashPage" target="_blank" rel="noopener">Unsplash</a>
    </p>
  </div>
</template>
