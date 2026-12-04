<script setup lang="ts">
import { computed, type PropType } from "vue"
import { type AvatarSize, type AvatarVariant } from "./avatar.meta"
import type { StatusDotVariant } from "./status-dot.meta"
import UiAvatar from "./UiAvatar.vue"
import UiNumber from "./UiNumber.vue"
import UiTooltip from "./UiTooltip.vue"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/avatar.css"

export interface AvatarStackPerson {
  name: string
  src?: string
  variant?: AvatarVariant
  status?: StatusDotVariant
  statusLabel?: string
}

/*
 * Overlapping avatars, each ringed in the surface colour so they read as
 * separate. Each shows its name in a UiTooltip. Shows up to `max` people,
 * then a "+N" avatar for the rest, whose tooltip lists them and names it. People without a `variant` get "auto"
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
const overflowLabel = computed(() => `${hidden.value.length} more: ${hidden.value.map((person) => person.name).join(", ")}`)
</script>

<template>
  <div class="ui-avatar-stack" role="group" :data-size="size" :data-theme="theme">
    <UiTooltip v-for="person in shown" :key="person.name" :content="person.name">
      <UiAvatar v-bind="person" :variant="person.variant ?? 'auto'" :size="size" />
    </UiTooltip>
    <UiTooltip v-if="hidden.length" :content="overflowLabel" type="label">
      <span class="ui-avatar ui-avatar-overflow" data-variant="neutral" :data-size="size" role="img">
        <span class="ui-avatar-media" aria-hidden="true">
          <UiNumber class="ui-avatar-fallback" :value="hidden.length" prefix="+" />
        </span>
      </span>
    </UiTooltip>
  </div>
</template>
