<script setup lang="ts">
import { computed } from "vue"
import UiCarousel from "@uikit/components/UiCarousel.vue"
import UiChip from "@uikit/components/UiChip.vue"
import { carouselMeta, type CarouselSize } from "@uikit/components/carousel.meta"
import { useSectionControl, useSectionState } from "../canvas/sectionState"
import { sampleCards, samplePhotos, type SampleCard, type SamplePhoto } from "../carousel/sampleSlides"

/*
 * The pure CSS carousel in its three layouts: single photos with captions
 * that rise in on snap, peeking text cards, and an edge-to-edge strip with
 * floating markers. Pickers set the size and which generated controls
 * show (the meta's states).
 */
const state = useSectionState()
const size = useSectionControl("size", carouselMeta.defaults.size)
const shared = computed(() => ({ ...carouselMeta.states[state.value]?.props, size: size.value as CarouselSize }))

const photo = (item: unknown) => item as SamplePhoto
const card = (item: unknown) => item as SampleCard
const photoLabel = (item: unknown, index: number, count: number) => `${photo(item).title}, ${index + 1} of ${count}`
</script>

<template>
  <div class="carousel-examples canvas-scroll">
    <div class="carousel-example">
      <code class="variant-grid-heading">single · photos with captions</code>
      <UiCarousel v-bind="shared" variant="single" :items="samplePhotos" label="Landscapes" :item-label="photoLabel">
        <template #default="{ item }">
          <img class="carousel-photo" :src="photo(item).src" alt="" />
          <span class="ui-carousel-caption">{{ photo(item).title }}</span>
        </template>
      </UiCarousel>
    </div>
    <div class="carousel-example">
      <code class="variant-grid-heading">peek · cards</code>
      <UiCarousel v-bind="shared" variant="peek" :items="sampleCards" label="Kit highlights">
        <template #default="{ item }">
          <article class="carousel-card">
            <UiChip :variant="card(item).tagVariant" size="sm">{{ card(item).tag }}</UiChip>
            <h3 class="ui-text-headline-semibold">{{ card(item).title }}</h3>
            <p class="ui-text-body-regular">{{ card(item).text }}</p>
          </article>
        </template>
      </UiCarousel>
    </div>
    <div class="carousel-example carousel-example-wide">
      <code class="variant-grid-heading">bleed · edge to edge</code>
      <UiCarousel v-bind="shared" variant="bleed" :items="samplePhotos" label="Landscapes, full width" :item-label="photoLabel">
        <template #default="{ item }">
          <img class="carousel-photo carousel-photo-wide" :src="photo(item).src" alt="" />
          <span class="ui-carousel-caption">{{ photo(item).title }}</span>
        </template>
      </UiCarousel>
    </div>
  </div>
</template>
