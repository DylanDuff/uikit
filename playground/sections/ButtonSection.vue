<script setup lang="ts">
import UiButton from "@uikit/components/UiButton.vue"
import { buttonMeta } from "@uikit/components/button.meta"
import VariantGrid from "../VariantGrid.vue"
</script>

<template>
  <VariantGrid :component="UiButton" :meta="buttonMeta" />
</template>
