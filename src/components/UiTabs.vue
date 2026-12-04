<script setup lang="ts">
import { computed, type PropType } from "vue"
import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from "@ui-sdk/vue/tabs"
import { normalizeOptions, type ListOption } from "./options"
import { segmentsMeta, type SegmentSize, type SegmentVariant } from "./segments.meta"
import SegmentContent from "./SegmentContent.vue"
import UiTooltip from "./UiTooltip.vue"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/segments.css"

/*
 * A tab bar with optional panels: UI SDK's Tabs, styled by the shared
 * segments core (segments.css) with items at their natural width. `items`
 * takes list options: strings or { value, label, icon?, iconOnly?, badge?,
 * disabled? }; icons are aria-hidden like UI SDK's TabsTabIcon. A
 * panel renders for each item that has a slot named after its value
 * (`<template #account>…</template>`); with none it's a bare tab bar.
 * `aria-label` names the list. Other attrs (defaultValue, v-model:value,
 * activation, loop, orientation, @value-change…) go to Tabs.
 */
defineOptions({ inheritAttrs: false })

const props = defineProps({
  ...themeProps,
  items: { type: Array as PropType<ListOption[]>, required: true },
  variant: { type: String as PropType<SegmentVariant>, default: "underline" },
  size: { type: String as PropType<SegmentSize>, default: segmentsMeta.defaults.size },
  /** Names the tab list (aria-label goes to the list, not the root). */
  ariaLabel: { type: String, default: undefined },
})

const options = computed(() => normalizeOptions(props.items))
</script>

<template>
  <Tabs v-bind="$attrs" class="ui-tabs" :data-theme="theme">
    <TabsList class="ui-segments ui-tabs-list" :aria-label="ariaLabel" :data-variant="variant" :data-size="size">
      <UiTooltip
        v-for="option in options"
        :key="option.value"
        :content="option.label"
        :disabled="!(option.iconOnly && option.icon)"
        type="label"
      >
        <TabsTab
          :value="option.value"
          :disabled="option.disabled"
          class="ui-segment"
          :data-icon-only="option.iconOnly && option.icon ? '' : undefined"
        >
          <SegmentContent :option="option" />
        </TabsTab>
      </UiTooltip>
      <TabsIndicator class="ui-segment-indicator" />
    </TabsList>
    <template v-for="option in options" :key="option.value">
      <TabsPanel v-if="$slots[option.value]" :value="option.value" class="ui-tabs-panel">
        <slot :name="option.value" />
      </TabsPanel>
    </template>
  </Tabs>
</template>
