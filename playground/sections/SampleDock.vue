<script lang="ts">
import type { MenuToggleVariant } from "@uikit/components/menu-toggle.meta"

/** A UiMorphMenu docked over SampleSite's page instead of the header's links. */
export interface SampleDockOptions {
  side: "bottom" | "top"
  theme?: "light" | "dark"
  toggle?: MenuToggleVariant
}
</script>

<script setup lang="ts">
import type { PropType } from "vue"
import UiButton from "@uikit/components/UiButton.vue"
import UiMorphMenu from "@uikit/components/UiMorphMenu.vue"
import type { NavLink } from "@uikit/components/navigation"

/*
 * SampleSite's morph menu: a sticky strip (no height of its own) that
 * holds the pill centred over the page, at the bottom of the window or in
 * the header's band at the top. SampleSite places it last or first in the
 * page, which is what makes sticky hold it there. A Home button sits
 * before the toggle.
 */
defineProps({
  dock: { type: Object as PropType<SampleDockOptions>, required: true },
  links: { type: Array as PropType<NavLink[]>, required: true },
})

const current = defineModel<string>("current")
</script>

<template>
  <div class="sample-dock" :data-side="dock.side">
    <UiMorphMenu
      :items="links"
      :current="current"
      :side="dock.side"
      :theme="dock.theme"
      :toggle-variant="dock.toggle"
      numbered
      @select="(value: string) => (current = value)"
    >
      <template #start>
        <UiButton variant="ghost" size="lg" icon="home" @click="current = links[0]?.value">Home</UiButton>
      </template>
    </UiMorphMenu>
  </div>
</template>
