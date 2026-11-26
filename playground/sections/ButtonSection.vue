<script setup lang="ts">
import UiButton from "@uikit/components/UiButton.vue"
import PlaygroundSection from "../PlaygroundSection.vue"

const variants = ["primary", "secondary", "ghost", "danger"] as const
const sizes = ["sm", "md", "lg"] as const

const wait = (milliseconds: number) => new Promise((resolve) => setTimeout(resolve, milliseconds))
</script>

<template>
  <PlaygroundSection title="Button">
    <div v-for="size in sizes" :key="size" class="playground-row">
      <UiButton v-for="variant in variants" :key="variant" :variant="variant" :size="size">
        {{ variant }} {{ size }}
      </UiButton>
    </div>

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
  </PlaygroundSection>
</template>
