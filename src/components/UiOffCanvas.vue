<script setup lang="ts">
import type { PropType } from "vue"
import { Dialog, DialogClose, DialogBackdrop, DialogContent, DialogTitle, DialogTrigger } from "@ui-sdk/vue/dialog"
import type { ButtonSize, ButtonVariant } from "./button.meta"
import type { MenuToggleVariant } from "./menu-toggle.meta"
import MenuToggleIcon from "./MenuToggleIcon.vue"
import LinkOrButton from "./LinkOrButton.vue"
import type { NavLink } from "./navigation"
import UiIcon from "./UiIcon.vue"
import UiTooltip from "./UiTooltip.vue"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/button.css"
import "../css/components/menu-toggle.css"
import "../css/components/offcanvas.css"
import "../css/components/scrollbar.css"

/*
 * A desktop off-canvas menu: a trigger button that slides a full-height
 * panel in from an edge of the window, over a dimmed page. It's UI SDK's
 * Dialog, so focus moves in and is kept there, Escape and an outside
 * press close it, and focus returns to the trigger.
 * - `items`: large links, each with an optional description; they arrive
 *   one after another. Choosing one closes the menu and emits `select`.
 * - `side`: start or end; `variant`: panel (flush to the edge) or
 *   floating (a rounded card inset from it).
 * - `inline`: keeps the panel and its dim in the page instead of above it
 *   (previews and frames), placed in their nearest positioned ancestor;
 *   the page around stays usable. `container` moves them into another
 *   element first, such as the frame, when the trigger sits inside a
 *   bar that would otherwise hold them (a sticky or blurred header).
 * - Default slot: the trigger's content (by default the kit's menu
 *   toggle lines, which turn into a close mark while it's open
 *   (`toggleVariant`), and "Menu"), styled as a kit button
 *   (`triggerVariant`, `size`). #footer
 *   sits at the bottom of the panel (actions, contact details).
 * `v-model:open` controls it; other attrs go to Dialog.
 */
defineOptions({ inheritAttrs: false })

defineProps({
  ...themeProps,
  items: { type: Array as PropType<NavLink[]>, default: () => [] },
  current: { type: String, default: undefined },
  /** Names the panel (its visible heading) and its navigation. */
  title: { type: String, default: "Menu" },
  side: { type: String as PropType<"start" | "end">, default: "end" },
  variant: { type: String as PropType<"panel" | "floating">, default: "panel" },
  inline: { type: Boolean, default: false },
  /** With `inline`: the element the panel and dim render into. */
  container: { type: Object as PropType<HTMLElement | null>, default: undefined },
  triggerVariant: { type: String as PropType<ButtonVariant>, default: "ghost" },
  /** The menu toggle animation on the default trigger (see UiMenuToggle). */
  toggleVariant: { type: String as PropType<MenuToggleVariant>, default: "squeeze" },
  size: { type: String as PropType<ButtonSize>, default: "md" },
})

const emit = defineEmits<{ select: [value: string] }>()
const open = defineModel<boolean>("open", { default: false })

function choose(item: NavLink) {
  emit("select", item.value)
  open.value = false
}
</script>

<template>
  <Dialog v-bind="$attrs" v-model:open="open" :modal="inline ? 'trap-focus' : true">
    <DialogTrigger
      :data-theme="theme"
      class="ui-button ui-menu-toggle ui-offcanvas-trigger"
      :data-variant="triggerVariant"
      :data-size="size"
      :data-animation="toggleVariant"
      :aria-expanded="open ? 'true' : 'false'"
    >
      <slot>
        <MenuToggleIcon :variant="toggleVariant" />
        Menu
      </slot>
    </DialogTrigger>
    <Teleport :to="container ?? 'body'" :disabled="!inline || !container" defer>
      <DialogBackdrop class="ui-offcanvas-backdrop" :data-inline="inline || undefined" />
      <DialogContent
        :data-theme="theme"
        class="ui-offcanvas"
        :inline="inline"
        :data-side="side"
        :data-variant="variant"
        :data-inline="inline || undefined"
      >
        <div class="ui-offcanvas-header">
          <DialogTitle class="ui-offcanvas-title">{{ title }}</DialogTitle>
          <UiTooltip :content="`Close ${title}`" side="bottom" type="label">
            <DialogClose class="ui-offcanvas-close">
              <UiIcon name="x" />
            </DialogClose>
          </UiTooltip>
        </div>
        <nav v-if="items.length" class="ui-offcanvas-nav ui-scrollbar" :aria-label="title">
          <ul class="ui-offcanvas-links">
            <li v-for="(item, index) in items" :key="item.value" :style="{ '--ui-offcanvas-index': index }">
              <LinkOrButton
                :href="item.href"
                class="ui-offcanvas-link"
                :current="item.value === current"
                @click="choose(item)"
              >
                <span class="ui-offcanvas-label">{{ item.label }}</span>
                <span v-if="item.description" class="ui-offcanvas-description">{{ item.description }}</span>
              </LinkOrButton>
            </li>
          </ul>
        </nav>
        <div v-if="$slots.footer" class="ui-offcanvas-footer">
          <slot name="footer" />
        </div>
      </DialogContent>
    </Teleport>
  </Dialog>
</template>
