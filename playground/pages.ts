import type { Component } from "vue"
import type { SectionControls } from "./canvas/sectionState"
import tokens from "@uikit/tokens/tokens.json"
import { buttonMeta } from "@uikit/components/button.meta"
import { sliderMeta } from "@uikit/components/slider.meta"
import { switchMeta } from "@uikit/components/switch.meta"
import ButtonSection from "./sections/ButtonSection.vue"
import PaletteSection from "./sections/PaletteSection.vue"
import RadiusSection from "./sections/RadiusSection.vue"
import SliderSection from "./sections/SliderSection.vue"
import SpacingSection from "./sections/SpacingSection.vue"
import SwitchSection from "./sections/SwitchSection.vue"
import TypographySection from "./sections/TypographySection.vue"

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
  /** Header dropdowns: `state` for component previews (a meta's state keys), or any named axis. */
  controls?: SectionControls
}

export const sections: CanvasSectionEntry[] = [
  { id: "palette", title: "Colour palette", x: 0, y: 0, component: PaletteSection },
  {
    id: "typography",
    title: "Typography",
    x: 0,
    y: 864,
    component: TypographySection,
    controls: { weight: Object.keys(tokens.typography.weights), font: Object.keys(tokens.typography.fonts) },
  },
  { id: "spacing", title: "Spacing", x: 1560, y: 696, component: SpacingSection },
  { id: "radius", title: "Radius", x: 1560, y: 300, component: RadiusSection },
  {
    id: "button",
    title: "Button",
    x: 936,
    y: 0,
    component: ButtonSection,
    controls: { state: Object.keys(buttonMeta.states) },
  },
  {
    id: "slider",
    title: "Slider",
    x: 936,
    y: 336,
    component: SliderSection,
    controls: { state: Object.keys(sliderMeta.states) },
  },
  {
    id: "switch",
    title: "Switch",
    x: 1560,
    y: 0,
    component: SwitchSection,
    controls: { state: Object.keys(switchMeta.states) },
  },
]
