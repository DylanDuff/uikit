<script setup lang="ts">
import { computed, ref } from "vue"
import IconLabel from "./IconLabel.vue"
import UiLink from "./UiLink.vue"
import UiTooltip from "./UiTooltip.vue"
import type { BreadcrumbItem } from "./breadcrumb"
import type { BreadcrumbSize } from "./breadcrumb.meta"
import { useTruncated } from "./truncation"
import "../css/layers.css"
import "../css/components/breadcrumb.css"

/*
 * One crumb of UiBreadcrumb: a muted UiLink when it has `href`, otherwise
 * plain text (the current page, or a level with no page of its own).
 * `current` sets aria-current="page". A label cut off by the crumb's max
 * width, or hidden by `iconOnly`, shows in full in a tooltip.
 */
const props = defineProps<{ item: BreadcrumbItem; current: boolean; size: BreadcrumbSize }>()
const emit = defineEmits<{ navigate: [item: BreadcrumbItem, event: MouseEvent] }>()

const text = ref<HTMLElement>()
const truncated = useTruncated(text, () => props.item.label)
const icons = computed(() => (props.item.iconOnly ? { icon: props.item.icon } : { iconStart: props.item.icon }))
const ariaCurrent = computed(() => (props.current ? "page" : undefined))
</script>

<template>
  <UiTooltip :content="item.label" :disabled="!item.iconOnly && !truncated" type="label">
    <UiLink
      v-if="item.href"
      v-bind="icons"
      class="ui-breadcrumb-link"
      variant="muted"
      :size="size"
      :href="item.href"
      :aria-current="ariaCurrent"
      @click="emit('navigate', item, $event)"
    >
      <span ref="text" class="ui-breadcrumb-text">{{ item.label }}</span>
    </UiLink>
    <span v-else class="ui-breadcrumb-link" :aria-current="ariaCurrent" :data-icon-only="item.iconOnly ? '' : undefined">
      <IconLabel v-bind="icons"><span ref="text" class="ui-breadcrumb-text">{{ item.label }}</span></IconLabel>
    </span>
  </UiTooltip>
</template>
