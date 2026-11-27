<script setup lang="ts">
import { themes } from "@uikit/components/theme"
import PhotoCredit from "./backdrop/PhotoCredit.vue"
import OptionSwitcher from "./OptionSwitcher.vue"
import { pageTheme } from "./theme"

/* The canvas theme; in glass, the backdrop photo's credit and shuffle join it. */
</script>

<template>
  <OptionSwitcher
    v-model="pageTheme"
    :options="themes"
    :icons="{ light: 'sun', dark: 'moon', glass: 'glass' }"
    label="Theme"
  />
  <PhotoCredit v-if="pageTheme === 'glass'" />
</template>
