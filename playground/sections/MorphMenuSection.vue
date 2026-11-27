<script setup lang="ts">
import { ref } from "vue"
import UiMorphMenu from "@uikit/components/UiMorphMenu.vue"
import type { MenuToggleVariant } from "@uikit/components/menu-toggle.meta"
import type { NavLink } from "@uikit/components/navigation"
import type { Theme } from "@uikit/components/theme"
import { useSectionControl } from "../canvas/sectionState"

/*
 * Working morph menus, laid out like the popup previews: one column per
 * docked edge, each a stage tall enough for the open panel so opening
 * never shifts the canvas. Closed, each is a single round toggle; press
 * it to watch it spring open. Pickers set the theme and the toggle's
 * animation.
 */
const theme = useSectionControl("theme", "page")
const toggle = useSectionControl("toggle", "squeeze")

const links: NavLink[] = [
  { value: "about", label: "About" },
  { value: "work", label: "Work" },
  { value: "experience", label: "Experience" },
  { value: "writing", label: "Writing" },
  { value: "contact", label: "Contact" },
]

const sides = ["bottom", "top"] as const
const current = ref("work")
</script>

<template>
  <div class="morph-menu-columns">
    <div v-for="side in sides" :key="side" class="popup-column">
      <code class="popup-column-title">side="{{ side }}"</code>
      <div class="morph-menu-stage" :data-side="side">
        <UiMorphMenu
          :items="links"
          :current="current"
          :side="side"
          :theme="theme === 'page' ? undefined : (theme as Theme)"
          :toggle-variant="toggle as MenuToggleVariant"
          numbered
          @select="(value: string) => (current = value)"
        />
      </div>
    </div>
  </div>
</template>
