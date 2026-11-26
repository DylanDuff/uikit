<script setup lang="ts">
import { computed } from "vue"
import UiSegmentedControl from "@uikit/components/UiSegmentedControl.vue"
import UiTabs from "@uikit/components/UiTabs.vue"
import { segmentsMeta } from "@uikit/components/segments.meta"
import { useSectionControl } from "../canvas/sectionState"
import VariantGrid from "../VariantGrid.vue"

/*
 * The segmented control and the tab bar share one look (segments.css) and
 * one meta, so they share one section: the "behaviour" picker swaps the
 * component in the variant grid. Tabs also get a working example with
 * panels, which the grid can't show.
 */
const behaviour = useSectionControl("behaviour", "segmented control")
const component = computed(() => (behaviour.value === "tabs" ? UiTabs : UiSegmentedControl))

const panels = [
  { value: "account", label: "Account" },
  { value: "security", label: "Security" },
  { value: "notifications", label: "Notifications" },
]
</script>

<template>
  <div class="segments-section">
    <VariantGrid :key="behaviour" :component="component" :meta="segmentsMeta" />
    <div v-if="behaviour === 'tabs'" class="segments-panels">
      <code class="variant-grid-heading">with panels</code>
      <UiTabs aria-label="Settings" :items="panels" default-value="account">
        <template #account>Your name, photo and email.</template>
        <template #security>Password, passkeys and sessions.</template>
        <template #notifications>What we email you about, and when.</template>
      </UiTabs>
    </div>
  </div>
</template>
