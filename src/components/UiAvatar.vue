<script setup lang="ts">
import { computed, type PropType } from "vue"
import { Avatar, AvatarFallback, AvatarImage } from "@ui-sdk/vue/avatar"
import { avatarColorFor, avatarMeta, initialsOf, type AvatarSize, type AvatarVariant } from "./avatar.meta"
import type { StatusDotVariant } from "./status-dot.meta"
import UiStatusDot from "./UiStatusDot.vue"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/avatar.css"

/*
 * A person or team: UI SDK's Avatar (image with an initials fallback while
 * it loads or if it fails), round, in BoardUI's sizes (xs 20 / sm 24 /
 * md 32 / lg 36px). `name` gives the initials and the accessible name;
 * `src` the photo. `variant` is the initials tint (neutral, a hue, or
 * "auto": a stable hue from the name). `status` adds a status dot in that
 * colour at the bottom-right; `statusLabel` names it ("Online"), and is
 * read with the name. The root is role="img" with one name in every
 * loading state; pass `decorative` when a visible name sits beside it.
 */
const props = defineProps({
  ...themeProps,
  name: { type: String, required: true },
  src: { type: String, default: undefined },
  variant: { type: String as PropType<AvatarVariant>, default: avatarMeta.defaults.variant },
  size: { type: String as PropType<AvatarSize>, default: avatarMeta.defaults.size },
  status: { type: String as PropType<StatusDotVariant>, default: undefined },
  statusLabel: { type: String, default: undefined },
  decorative: { type: Boolean, default: false },
})

const tint = computed(() => (props.variant === "auto" ? avatarColorFor(props.name) : props.variant))
const initials = computed(() => initialsOf(props.name, props.size === "xs" || props.size === "sm" ? 1 : 2))
const label = computed(() => [props.name, props.statusLabel].filter(Boolean).join(", "))
</script>

<template>
  <!-- The name sits on this outer span: UI SDK's Avatar root drops aria-label. -->
  <span
    :data-theme="theme"
    class="ui-avatar"
    :data-variant="tint"
    :data-size="size"
    :role="decorative ? undefined : 'img'"
    :aria-label="decorative ? undefined : label"
    :aria-hidden="decorative ? 'true' : undefined"
  >
    <Avatar class="ui-avatar-media" aria-hidden="true">
      <AvatarImage v-if="src" :src="src" alt="" class="ui-avatar-image" />
      <AvatarFallback class="ui-avatar-fallback">{{ initials }}</AvatarFallback>
    </Avatar>
    <UiStatusDot v-if="status" :variant="status" class="ui-avatar-status" />
  </span>
</template>
