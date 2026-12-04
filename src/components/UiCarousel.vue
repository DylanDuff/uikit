<script setup lang="ts">
import type { PropType } from "vue"
import { carouselMeta, type CarouselSize, type CarouselVariant } from "./carousel.meta"
import { iconImage } from "./icons"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/carousel.css"
import "../css/components/scrollbar.css"

/*
 * A carousel with no script: a horizontal scroll-snap track. Where the
 * browser supports CSS carousels (Chrome 135+), the track generates its
 * own previous / next buttons (::scroll-button) and a dot per slide
 * (::scroll-marker, :target-current); elsewhere it is a native swipeable,
 * snapping scroller with a thin scrollbar. carousel.css draws all of it.
 *
 * `items` are the slides; the default slot renders one ({ item, index }).
 * `label` names the carousel (the track is a focusable, named region, so
 * the arrow keys scroll it). `itemLabel` names each slide and its marker,
 * "2 of 5" by default.
 */
const props = defineProps({
  ...themeProps,
  items: { type: Array as PropType<readonly unknown[]>, required: true },
  label: { type: String, required: true },
  variant: { type: String as PropType<CarouselVariant>, default: carouselMeta.defaults.variant },
  size: { type: String as PropType<CarouselSize>, default: carouselMeta.defaults.size },
  /** Previous / next buttons (generated where supported). */
  buttons: { type: Boolean, default: true },
  /** A marker per slide (generated where supported). */
  markers: { type: Boolean, default: true },
  itemLabel: {
    type: Function as PropType<(item: unknown, index: number, count: number) => string>,
    default: (_item: unknown, index: number, count: number) => `${index + 1} of ${count}`,
  },
  /** Key per slide; defaults to its index. */
  itemKey: { type: Function as PropType<(item: unknown, index: number) => string | number>, default: undefined },
})

/** The button chevrons, as images: generated buttons can't hold an <svg>. */
const icons = {
  "--ui-carousel-icon-left": iconImage("chevron-left"),
  "--ui-carousel-icon-right": iconImage("chevron-right"),
}

/** A CSS string, for the marker's alt text (`content: "" / var(...)`). */
const cssString = (text: string) => `"${text.replace(/[\\"]/g, "\\$&").replace(/\n/g, " ")}"`

const slideLabel = (item: unknown, index: number) => props.itemLabel(item, index, props.items.length)
</script>

<template>
  <div
    class="ui-carousel"
    :data-variant="variant"
    :data-size="size"
    :data-buttons="buttons || undefined"
    :data-markers="markers || undefined"
    :data-theme="theme"
    :style="icons"
  >
    <div class="ui-carousel-track ui-scrollbar" role="region" aria-roledescription="carousel" :aria-label="label" tabindex="0">
      <div
        v-for="(item, index) in items"
        :key="itemKey ? itemKey(item, index) : index"
        class="ui-carousel-slide"
        role="group"
        aria-roledescription="slide"
        :aria-label="slideLabel(item, index)"
        :style="{ '--ui-carousel-slide-label': cssString(slideLabel(item, index)) }"
      >
        <slot :item="item" :index="index" />
      </div>
    </div>
  </div>
</template>
