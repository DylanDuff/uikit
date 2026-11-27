<script setup lang="ts">
import { ref, type PropType } from "vue"
import UiButton from "@uikit/components/UiButton.vue"
import UiChip from "@uikit/components/UiChip.vue"
import UiInput from "@uikit/components/UiInput.vue"
import UiSegmentedControl from "@uikit/components/UiSegmentedControl.vue"
import UiSwitch from "@uikit/components/UiSwitch.vue"
import type { Theme } from "@uikit/components/theme"

/*
 * One small card of kit components pinned to a theme ([data-theme] on
 * the card), for the Themes section. It's a pane: surface, edge and
 * backdrop come from the theme's tokens, so in glass it frosts whatever
 * is behind it.
 */
defineProps({ theme: { type: String as PropType<Theme>, required: true } })

const plan = ref("monthly")
const plans = [
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly" },
]
const alerts = ref(true)
</script>

<template>
  <div class="theme-sample" :data-theme="theme">
    <div class="theme-sample-heading">
      <h3 class="ui-text-headline-semibold">Upgrade plan</h3>
      <UiChip variant="blue" size="sm">Pro</UiChip>
    </div>
    <p class="theme-sample-muted ui-text-body-2-regular">Billed to the card on file. Cancel any time.</p>
    <UiInput placeholder="you@example.com">Email</UiInput>
    <UiSegmentedControl v-model:value="plan" :items="plans" aria-label="Billing" />
    <UiSwitch v-model:checked="alerts">Usage alerts</UiSwitch>
    <div class="theme-sample-actions">
      <UiButton variant="secondary">Cancel</UiButton>
      <UiButton>Upgrade</UiButton>
    </div>
  </div>
</template>
