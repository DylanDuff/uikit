<script setup lang="ts">
import { computed, type PropType } from "vue"
import { type AvatarSize, type AvatarVariant } from "./avatar.meta"
import type { StatusDotVariant } from "./status-dot.meta"
import UiAvatar from "./UiAvatar.vue"
import UiNumber from "./UiNumber.vue"
import { themeProps } from "./theme"

export interface AvatarStackPerson {
  name: string
  src?: string
  variant?: AvatarVariant
  status?: StatusDotVariant
  statusLabel?: string
}

/*
 * Overlapping avatars, each ringed in the surface colour so they read as
 * separate. Shows up to `max` people, then a "+N" avatar for the rest
 * (its accessible name lists them). People without a `variant` get "auto"
 * colours, so neighbours differ. `aria-label` names the group (e.g.
 * "Project members").
 */
const props = defineProps({
  ...themeProps,
  people: { type: Array as PropType<AvatarStackPerson[]>, required: true },
  max: { type: Number, default: 4 },
  size: { type: String as PropType<AvatarSize>, default: "md" },
})

const shown = computed(() =>
  props.people.length > props.max ? props.people.slice(0, props.max - 1) : props.people
)
const hidden = computed(() => props.people.slice(shown.value.length))
</script>

<template>
  <div class="ui-avatar-stack" role="group" :data-size="size" :data-theme="theme">
    <UiAvatar
      v-for="person in shown"
      :key="person.name"
      v-bind="person"
      :variant="person.variant ?? 'auto'"
      :size="size"
    />
    <span
      v-if="hidden.length"
      class="ui-avatar ui-avatar-overflow"
      data-variant="neutral"
      :data-size="size"
      role="img"
      :aria-label="`${hidden.length} more: ${hidden.map((person) => person.name).join(', ')}`"
    >
      <span class="ui-avatar-media" aria-hidden="true">
        <UiNumber class="ui-avatar-fallback" :value="hidden.length" prefix="+" />
      </span>
    </span>
  </div>
</template>
