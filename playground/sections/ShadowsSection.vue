<script setup lang="ts">
import { computed } from "vue"
import { currentPhoto, imageUrl } from "../backdrop/photos"
import { useSectionControl } from "../canvas/sectionState"

/*
 * Elevation, built like motion: a primitive scale, then one role per job.
 * Every card is drawn with the real token, on a stage pinned to the
 * picked theme (glass stands on the backdrop photo so it has something
 * to frost), so the section reads the same whatever the page's theme.
 */
interface ShadowSpecimen {
  name: string
  use: string
}

const scale: ShadowSpecimen[] = [
  { name: "none", use: "Flat" },
  { name: "xs", use: "Contact" },
  { name: "sm", use: "Lifted" },
  { name: "md", use: "Raised" },
  { name: "lg", use: "Overlay" },
  { name: "xl", use: "Highest" },
]

const roles: ShadowSpecimen[] = [
  { name: "resting", use: "Fields, indicators" },
  { name: "popover", use: "Menus, tooltips, toasts" },
  { name: "overlay", use: "Dialogs, drawers" },
  { name: "frame", use: "Windows, frames" },
  { name: "control", use: "Solid buttons" },
  { name: "control-pressed", use: "Pressed" },
  { name: "control-subtle", use: "Knobs, thumbs" },
  { name: "well", use: "Tracks, boxes" },
  { name: "outline", use: "Colour fields" },
  { name: "focus", use: "Items, links" },
  { name: "focus-inset", use: "Clipped parts" },
  { name: "focus-halo", use: "Controls, buttons" },
]

const theme = useSectionControl("theme", "light")
// The stage is about 1000px wide: 2000 covers it at 2x.
const photo = computed(() => `url("${imageUrl(currentPhoto.value, 2000)}")`)
const groups = [
  { title: "Scale", items: scale },
  { title: "Roles", items: roles },
]
</script>

<template>
  <div
    class="theme-stage shadow-stage"
    :data-theme="theme"
    :data-photo="theme === 'glass' || undefined"
    :style="theme === 'glass' ? { backgroundImage: photo } : undefined"
  >
    <div v-for="group in groups" :key="group.title" class="shadow-group">
      <h3 class="shadow-group-title ui-text-body-semibold">{{ group.title }}</h3>
      <div class="shadow-grid">
        <div v-for="item in group.items" :key="item.name" class="shadow-specimen">
          <div class="shadow-card" :style="{ boxShadow: `var(--ui-shadow-${item.name})` }" />
          <code class="ui-text-caption-1-medium">{{ item.name }}</code>
          <span class="shadow-use ui-text-caption-2-regular">{{ item.use }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
