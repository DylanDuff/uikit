<script setup lang="ts">
import type { PropType } from "vue"
import { Accordion, AccordionHeader, AccordionItem, AccordionPanel, AccordionTrigger } from "@ui-sdk/vue/accordion"
import { accordionMeta, type AccordionSize, type AccordionVariant } from "./accordion.meta"
import type { IconName } from "./icons"
import UiIcon from "./UiIcon.vue"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/accordion.css"

export interface AccordionEntry {
  value: string
  title: string
  /** Muted second line under the title (settings-style items). */
  description?: string
  icon?: IconName
  disabled?: boolean
  /** Plain-text panel body; a slot named after the value replaces it. */
  content?: string
}

/*
 * Sections that open in place: UI SDK's Accordion,
 * one heading button per item. `items` define the headings; each panel is
 * the slot named after its value (`<template #billing>…</template>`), or
 * the item's `content`. Variants: divided (rules between rows), contained
 * (rows on a muted tray; the open one lifts), separated (each row a card).
 * `indicator`: a chevron that turns, or a plus that becomes ×. Panels ease
 * open while their content fades, settles and sharpens; closed panels stay
 * findable by the browser's find in page (hiddenUntilFound). Other attrs
 * (defaultValue, v-model:value, multiple, collapsible, disabled,
 * @value-change…) go to Accordion.
 */
defineOptions({ inheritAttrs: false })

defineProps({
  ...themeProps,
  items: { type: Array as PropType<AccordionEntry[]>, required: true },
  variant: { type: String as PropType<AccordionVariant>, default: accordionMeta.defaults.variant },
  size: { type: String as PropType<AccordionSize>, default: accordionMeta.defaults.size },
  indicator: { type: String as PropType<"chevron" | "plus">, default: "chevron" },
})
</script>

<template>
  <Accordion
    :data-theme="theme"
    hidden-until-found
    v-bind="$attrs"
    class="ui-accordion"
    :data-variant="variant"
    :data-size="size"
    :data-indicator="indicator"
  >
    <AccordionItem
      v-for="item in items"
      :key="item.value"
      :value="item.value"
      :disabled="item.disabled"
      class="ui-accordion-item"
    >
      <AccordionHeader class="ui-accordion-header">
        <AccordionTrigger class="ui-accordion-trigger">
          <span v-if="item.icon" class="ui-accordion-icon"><UiIcon :name="item.icon" /></span>
          <span class="ui-accordion-heading">
            <span class="ui-accordion-title">{{ item.title }}</span>
            <span v-if="item.description" class="ui-accordion-description">{{ item.description }}</span>
          </span>
          <UiIcon :name="indicator === 'plus' ? 'plus' : 'chevron-down'" class="ui-accordion-indicator" />
        </AccordionTrigger>
      </AccordionHeader>
      <AccordionPanel class="ui-accordion-panel">
        <div class="ui-accordion-content">
          <slot :name="item.value" :item="item">{{ item.content }}</slot>
        </div>
      </AccordionPanel>
    </AccordionItem>
  </Accordion>
</template>
