import type { Component } from "vue"
import { buttonMeta } from "@uikit/components/button.meta"
import { sliderMeta } from "@uikit/components/slider.meta"
import { switchMeta } from "@uikit/components/switch.meta"
import ButtonSection from "./sections/ButtonSection.vue"
import PaletteSection from "./sections/PaletteSection.vue"
import SliderSection from "./sections/SliderSection.vue"
import SwitchSection from "./sections/SwitchSection.vue"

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
  /** Preview states offered in the section header (usually a meta's state keys). */
  states?: readonly string[]
}

export const sections: CanvasSectionEntry[] = [
  { id: "palette", title: "Colour palette", x: 0, y: 0, component: PaletteSection },
  {
    id: "button",
    title: "Button",
    x: 936,
    y: 0,
    component: ButtonSection,
    states: Object.keys(buttonMeta.states),
  },
  {
    id: "slider",
    title: "Slider",
    x: 936,
    y: 336,
    component: SliderSection,
    states: Object.keys(sliderMeta.states),
  },
  {
    id: "switch",
    title: "Switch",
    x: 1560,
    y: 0,
    component: SwitchSection,
    states: Object.keys(switchMeta.states),
  },
]
