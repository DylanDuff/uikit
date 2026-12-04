<script setup lang="ts">
import { computed, type PropType } from "vue"
import BreadcrumbCrumb from "./BreadcrumbCrumb.vue"
import BreadcrumbOverflow from "./BreadcrumbOverflow.vue"
import UiIcon from "./UiIcon.vue"
import { separatorIcons, toSegments, type BreadcrumbItem } from "./breadcrumb"
import { breadcrumbMeta, type BreadcrumbSize, type BreadcrumbVariant } from "./breadcrumb.meta"
import { compactQuery, useMediaQuery } from "./media"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/breadcrumb.css"

/*
 * Breadcrumb trail: where the page sits in the site, as a list of links
 * ending in the current page (aria-current="page"). UI SDK has no
 * breadcrumb and a list of links needs no behaviour, so this is a <nav>
 * of <ol>; the collapsed crumbs open in UI SDK's Menu.
 *
 * `variant` picks the separator (chevron, slash, arrow, dot); the
 * #separator slot draws your own. Past `maxItems` crumbs, the middle
 * collapses into an ellipsis menu, keeping `itemsBefore` and
 * `itemsAfter`. Long labels truncate at the crumb's max width and show in
 * full in a tooltip.
 *
 * `presentation` "auto" switches to the compact layout below 48rem
 * (compactQuery); "trail" and "compact" pin one. `compact` picks what that
 * layout is: "collapse" (first crumb, ellipsis, current page, on one line)
 * or "back" (a single back link to the parent page). Link clicks emit
 * `navigate` (item, event) for client-side routing.
 */
const props = defineProps({
  ...themeProps,
  items: { type: Array as PropType<BreadcrumbItem[]>, required: true },
  variant: { type: String as PropType<BreadcrumbVariant>, default: breadcrumbMeta.defaults.variant },
  size: { type: String as PropType<BreadcrumbSize>, default: breadcrumbMeta.defaults.size },
  /** The landmark's name. */
  label: { type: String, default: "Breadcrumb" },
  /** Collapse once the trail has more crumbs than this; 0 never collapses. */
  maxItems: { type: Number, default: 0 },
  itemsBefore: { type: Number, default: 1 },
  itemsAfter: { type: Number, default: 2 },
  presentation: { type: String as PropType<"auto" | "trail" | "compact">, default: "auto" },
  compact: { type: String as PropType<"collapse" | "back">, default: "collapse" },
  /** The ellipsis button's name and tooltip. */
  overflowLabel: { type: String, default: "Show hidden pages" },
})
const emit = defineEmits<{ navigate: [item: BreadcrumbItem, event: MouseEvent] }>()

const narrow = useMediaQuery(compactQuery)
const isCompact = computed(() => props.presentation === "compact" || (props.presentation === "auto" && narrow.value))

/** The back link of the "back" layout: the parent page, with a back chevron. */
const back = computed<BreadcrumbItem | undefined>(() => {
  const parent = props.items.at(-2)
  if (!isCompact.value || props.compact !== "back" || !parent?.href) {
    return undefined
  }
  return { label: parent.label, href: parent.href, icon: "chevron-left" }
})

const segments = computed(() =>
  toSegments(
    props.items,
    isCompact.value
      ? { max: 1, before: 1, after: 1 }
      : { max: props.maxItems, before: props.itemsBefore, after: props.itemsAfter }
  )
)

const presentationHook = computed(() => (back.value ? "back" : isCompact.value ? "compact" : "trail"))
const forward = (item: BreadcrumbItem, event: MouseEvent) => emit("navigate", item, event)
</script>

<template>
  <nav
    class="ui-breadcrumb"
    :aria-label="label"
    :data-variant="variant"
    :data-size="size"
    :data-presentation="presentationHook"
    :data-theme="theme"
  >
    <BreadcrumbCrumb v-if="back" :item="back" :current="false" :size="size" @navigate="forward" />
    <ol v-else class="ui-breadcrumb-list">
      <template v-for="(segment, index) in segments" :key="index">
        <li v-if="index" class="ui-breadcrumb-separator" aria-hidden="true">
          <slot name="separator"><UiIcon class="ui-breadcrumb-separator-icon" :name="separatorIcons[variant]" /></slot>
        </li>
        <li class="ui-breadcrumb-item">
          <BreadcrumbOverflow
            v-if="segment.type === 'overflow'"
            :items="segment.items"
            :label="overflowLabel"
            :size="size"
            :theme="theme"
            @navigate="forward"
          />
          <BreadcrumbCrumb v-else :item="segment.item" :current="segment.current" :size="size" @navigate="forward" />
        </li>
      </template>
    </ol>
  </nav>
</template>
