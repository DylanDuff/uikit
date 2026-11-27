<script setup lang="ts">
import { computed } from "vue"
import { currentPhoto, imageUrl } from "../backdrop/photos"

/*
 * A stage pinned to one theme, so a section reads the same whatever the
 * page's theme. Glass stands on the current backdrop photo (shuffled from
 * the theme toolbar) so it has something to frost. `photoWidth` is the
 * photo's request width: about twice the stage's, for 2x screens.
 */
const props = defineProps({
  theme: { type: String, required: true },
  photoWidth: { type: Number, default: 2000 },
  /** Set [data-theme] on the stage; off when the content pins its own theme. */
  pinned: { type: Boolean, default: true },
})

const glass = computed(() => props.theme === "glass")
const photo = computed(() => `url("${imageUrl(currentPhoto.value, props.photoWidth)}")`)
</script>

<template>
  <div
    class="theme-stage"
    :data-theme="pinned ? theme : undefined"
    :data-photo="glass || undefined"
    :style="glass ? { backgroundImage: photo } : undefined"
  >
    <slot />
  </div>
</template>
