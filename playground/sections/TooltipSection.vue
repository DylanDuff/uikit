<script setup lang="ts">
import { ref } from "vue"
import UiButton from "@uikit/components/UiButton.vue"
import UiInput from "@uikit/components/UiInput.vue"
import UiTooltip from "@uikit/components/UiTooltip.vue"
import type { IconName } from "@uikit/components/icons"

/*
 * UiTooltip. The first rows are always-open specimens ([data-static]: the
 * real thing lives in the top layer, where it can't sit inline); the rest
 * are live. Hover along the toolbar to see grouping (the next tooltip
 * opens at once), Tab through it for focus, hold a finger on any trigger
 * on a phone, and tap the info button. Pressing "Copy link" swaps its
 * tooltip's text, which slides and resizes.
 */
const sides = ["top", "right", "bottom", "left"] as const

const tools: { icon: IconName; label: string; shortcut: string }[] = [
  { icon: "pencil", label: "Edit", shortcut: "e" },
  { icon: "copy", label: "Duplicate", shortcut: "mod+d" },
  { icon: "share", label: "Share", shortcut: "mod+shift+s" },
  { icon: "star", label: "Add to favourites", shortcut: "f" },
  { icon: "search", label: "Search", shortcut: "mod+k" },
]

const title = ref("")

/* Content change: the label slides to the new text and the bubble resizes. */
const copied = ref(false)
let copiedTimer: ReturnType<typeof setTimeout> | undefined
function copyLink() {
  copied.value = true
  clearTimeout(copiedTimer)
  copiedTimer = setTimeout(() => (copied.value = false), 1500)
}
</script>

<template>
  <div class="variant-grid tooltip-section" style="--variant-columns: 1">
    <code class="variant-grid-heading">sides</code>
    <div class="tooltip-specimens">
      <div v-for="side in sides" :key="side" class="ui-tooltip" role="tooltip" data-static :data-side="side">
        <div class="ui-tooltip-arrow" :data-side="side" />
        {{ side.charAt(0).toUpperCase() + side.slice(1) }}
      </div>
    </div>

    <code class="variant-grid-heading">content</code>
    <div class="tooltip-specimens">
      <div class="ui-tooltip" role="tooltip" data-static>Add to library</div>
      <div class="ui-tooltip" role="tooltip" data-static>
        Duplicate <span class="ui-tooltip-shortcut">⌘D</span>
      </div>
      <div class="ui-tooltip" role="tooltip" data-static data-rich>
        <span class="ui-tooltip-title">Storage</span>
        <p class="ui-tooltip-description">Files in the trash still count towards your 15 GB.</p>
      </div>
    </div>

    <code class="variant-grid-heading">toolbar</code>
    <div class="tooltip-toolbar" role="toolbar" aria-label="Formatting">
      <UiTooltip v-for="tool in tools" :key="tool.label" :content="tool.label" :shortcut="tool.shortcut" type="label">
        <UiButton variant="ghost" size="md" :icon="tool.icon">{{ tool.label }}</UiButton>
      </UiTooltip>
    </div>

    <code class="variant-grid-heading">arrow, rich</code>
    <div class="tooltip-specimens">
      <UiTooltip content="Anyone with the link can view" arrow side="bottom">
        <UiButton variant="secondary" icon-start="share">Share</UiButton>
      </UiTooltip>
      <UiTooltip shortcut="mod+shift+p" side="right">
        <UiButton variant="secondary" icon-start="lock">Make private</UiButton>
        <template #content>
          <span class="ui-tooltip-title">Make private</span>
          <p class="ui-tooltip-description">Only you and people you invite can open it.</p>
        </template>
      </UiTooltip>
    </div>

    <code class="variant-grid-heading">content change</code>
    <div class="tooltip-specimens">
      <UiTooltip :content="copied ? 'Link copied to clipboard' : 'Copy link'" :close-on-press="false" type="label">
        <UiButton variant="secondary" :icon-start="copied ? 'check' : 'copy'" @click="copyLink">Copy link</UiButton>
      </UiTooltip>
    </div>

    <code class="variant-grid-heading">tap to show</code>
    <div class="tooltip-specimens">
      <span class="tooltip-meter">Storage: 12.4 of 15 GB</span>
      <UiTooltip content="Files in the trash still use storage." touch="tap" arrow>
        <UiButton variant="ghost" size="sm" icon="info">About storage</UiButton>
      </UiTooltip>
    </div>

    <code class="variant-grid-heading">explains disabled</code>
    <div class="tooltip-specimens">
      <UiInput v-model:value="title" size="sm" placeholder="Post title" aria-label="Post title" />
      <!-- Focusable while disabled (aria-disabled), so keyboard users reach the explanation. -->
      <UiTooltip content="Add a title to publish" :disabled="!!title.trim()" side="right">
        <UiButton size="sm" :disabled="!title.trim()" focusable-when-disabled>Publish</UiButton>
      </UiTooltip>
    </div>
  </div>
</template>
