<script setup lang="ts">
import UiButton from "@uikit/components/UiButton.vue"
import { currentPhoto, photoPage, photographerPage, shufflePhoto, unsplashPage } from "./photos"

/* Credit for the glass backdrop photo, as Unsplash asks, and a shuffle button. */
</script>

<template>
  <div class="photo-credit">
    <UiButton size="md" variant="ghost" icon="shuffle" title="Shuffle photo" @click="shufflePhoto">
      Shuffle photo
    </UiButton>
    <p class="photo-credit-text">
      <a :href="photoPage(currentPhoto)" target="_blank" rel="noopener">Photo</a> by
      <a :href="photographerPage(currentPhoto)" target="_blank" rel="noopener">{{ currentPhoto.photographer }}</a>
      on <a :href="unsplashPage" target="_blank" rel="noopener">Unsplash</a>
    </p>
  </div>
</template>
