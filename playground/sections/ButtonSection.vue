<script setup lang="ts">
import UiButton from "@uikit/components/UiButton.vue"
import { buttonMeta } from "@uikit/components/button.meta"
import VariantGrid from "../VariantGrid.vue"

const wait = (milliseconds: number) => new Promise((resolve) => setTimeout(resolve, milliseconds))
</script>

<template>
  <div class="playground-stack">
    <VariantGrid :component="UiButton" :meta="buttonMeta" />

    <div class="playground-row">
      <UiButton pending-announcement="Saving" @click="() => wait(1500)">Pending (click me)</UiButton>
      <UiButton disabled>Disabled</UiButton>
      <UiButton disabled focusable-when-disabled variant="secondary">Focusable disabled</UiButton>
      <UiButton variant="ghost">
        <template #render="{ props }">
          <a v-bind="props" href="#">Rendered as link</a>
        </template>
      </UiButton>
    </div>
  </div>
</template>
