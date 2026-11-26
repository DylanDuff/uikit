<script setup lang="ts">
import UiSlider from "@uikit/components/UiSlider.vue"
import { sliderMeta } from "@uikit/components/slider.meta"
import VariantGrid from "../VariantGrid.vue"
</script>

<template>
  <VariantGrid :component="UiSlider" :meta="sliderMeta" />
</template>
