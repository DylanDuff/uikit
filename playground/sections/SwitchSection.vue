<script setup lang="ts">
import UiSwitch from "@uikit/components/UiSwitch.vue"
import { switchMeta } from "@uikit/components/switch.meta"
import VariantGrid from "../VariantGrid.vue"
</script>

<template>
  <VariantGrid :component="UiSwitch" :meta="switchMeta" />
</template>
