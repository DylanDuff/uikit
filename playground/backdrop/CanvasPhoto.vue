<script setup lang="ts">
import { ref, watch } from "vue"
import { currentPhoto, imageSources } from "./photos"

/*
 * The glass theme's canvas backdrop: the current Unsplash photo covering
 * the viewport, behind the stage (a leaf element, so camera changes never
 * touch it). Mounted only while glass is on, so nothing loads otherwise.
 * A new photo is decoded off screen first and swapped in when ready, then
 * fades in, so a shuffle never flashes the bare canvas.
 */
const shown = ref<ReturnType<typeof imageSources>>()
const loaded = ref(false)

watch(
  currentPhoto,
  async (photo) => {
    const sources = imageSources(photo)
    const probe = new Image()
    probe.sizes = sources.sizes
    probe.srcset = sources.srcset
    probe.src = sources.src
    try {
      await probe.decode()
    } catch {
      // Offline or blocked: keep the current photo (or the plain canvas).
      return
    }
    if (photo !== currentPhoto.value) {
      return
    }
    loaded.value = false
    shown.value = sources
  },
  { immediate: true }
)
</script>

<template>
  <img
    v-if="shown"
    class="canvas-photo"
    :src="shown.src"
    :srcset="shown.srcset"
    :sizes="shown.sizes"
    alt=""
    aria-hidden="true"
    decoding="async"
    :data-loaded="loaded || undefined"
    @load="loaded = true"
  />
</template>
