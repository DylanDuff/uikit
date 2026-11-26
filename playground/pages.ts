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
 * Canvas pages, like Figma pages: each page is its own canvas of sections
 * placed at fixed world coordinates (px at 100% zoom). Foundations holds
 * the token primitives; Components holds UI elements. Add a section by
 * creating sections/<Name>Section.vue and placing it on a page here.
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

export interface CanvasPage {
  id: string
  title: string
  sections: CanvasSectionEntry[]
}

export const pages: CanvasPage[] = [
  {
    id: "foundations",
    title: "Foundations",
    sections: [
      {
        id: "typography",
        title: "Typography",
        x: 0,
        y: 0,
        component: TypographySection,
        controls: { weight: Object.keys(tokens.typography.weights), font: Object.keys(tokens.typography.fonts) },
      },
      { id: "palette", title: "Colour palette", x: 1224, y: 0, component: PaletteSection },
      { id: "radius", title: "Radius", x: 2160, y: 0, component: RadiusSection },
      { id: "spacing", title: "Spacing", x: 2160, y: 384, component: SpacingSection },
    ],
  },
  {
    id: "components",
    title: "Components",
    sections: [
      {
        id: "button",
        title: "Button",
        x: 0,
        y: 0,
        component: ButtonSection,
        controls: { state: Object.keys(buttonMeta.states) },
      },
      {
        id: "switch",
        title: "Switch",
        x: 624,
        y: 0,
        component: SwitchSection,
        controls: { state: Object.keys(switchMeta.states) },
      },
      {
        id: "slider",
        title: "Slider",
        x: 0,
        y: 336,
        component: SliderSection,
        controls: { state: Object.keys(sliderMeta.states) },
      },
    ],
  },
]
