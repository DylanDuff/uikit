<script setup lang="ts">
import UiIcon from "./UiIcon.vue"
import { iconLabelProps } from "./icons"

/*
 * Content of a button or link: the label with optional icons before and
 * after it. With `icon`, only that icon shows and the label stays as
 * visually hidden text, so the control keeps its accessible name.
 */
defineProps(iconLabelProps)
</script>

<template>
  <template v-if="icon">
    <UiIcon :name="icon" />
    <span class="ui-visually-hidden"><slot /></span>
  </template>
  <template v-else>
    <UiIcon v-if="iconStart" :name="iconStart" />
    <slot />
    <UiIcon v-if="iconEnd" :name="iconEnd" />
  </template>
</template>
