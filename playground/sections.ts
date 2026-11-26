import type { Component } from "vue"
import ButtonSection from "./sections/ButtonSection.vue"
import TokenSection from "./sections/TokenSection.vue"

/*
 * Canvas layout. Each entry is one Figma-style section at fixed world
 * coordinates (px at 100% zoom). Add a component by creating
 * sections/<Name>Section.vue and placing it here.
 */
export interface CanvasSectionEntry {
  id: string
  title: string
  x: number
  y: number
  component: Component
}

export const sections: CanvasSectionEntry[] = [
  { id: "tokens", title: "Semantic colours", x: 0, y: 0, component: TokenSection },
  { id: "button", title: "Button", x: 1040, y: 0, component: ButtonSection },
]
