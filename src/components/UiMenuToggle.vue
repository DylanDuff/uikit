<script setup lang="ts">
import { ref, watch, type PropType } from "vue"
import { Button } from "@ui-sdk/vue/button"
import type { ButtonVariant } from "./button.meta"
import { menuToggleMeta, type MenuToggleSize, type MenuToggleVariant } from "./menu-toggle.meta"

/*
 * A square menu button whose three lines animate into a close mark (or a
 * back arrow) while it's expanded. It's UI SDK's Button styled as a kit
 * icon-only button (`buttonVariant`, `size`), reporting its state with
 * aria-expanded; point `aria-controls` at the menu it opens.
 *
 * The drawing is one SVG (menu-toggle.css animates its lines); `variant`
 * picks the animation. The default slot is the visually hidden label
 * ("Menu"): keep it the same in both states, screen readers announce
 * expanded or collapsed.
 *
 * `v-model:expanded` controls it; `defaultExpanded` starts it open when
 * uncontrolled. Other attrs (disabled, aria-controls, @click…) go to Button.
 */
const props = defineProps({
  variant: { type: String as PropType<MenuToggleVariant>, default: menuToggleMeta.defaults.variant },
  size: { type: String as PropType<MenuToggleSize>, default: menuToggleMeta.defaults.size },
  buttonVariant: { type: String as PropType<ButtonVariant>, default: "ghost" },
  expanded: { type: Boolean, default: undefined },
  defaultExpanded: { type: Boolean, default: false },
})

const emit = defineEmits<{ "update:expanded": [expanded: boolean] }>()

const open = ref(props.expanded ?? props.defaultExpanded)
watch(
  () => props.expanded,
  (expanded) => {
    if (expanded !== undefined) {
      open.value = expanded
    }
  }
)

function toggle() {
  const next = !open.value
  if (props.expanded === undefined) {
    open.value = next
  }
  emit("update:expanded", next)
}
</script>

<template>
  <Button
    class="ui-button ui-menu-toggle"
    :data-variant="buttonVariant"
    :data-size="size"
    data-icon-only=""
    :data-animation="variant"
    :aria-expanded="open ? 'true' : 'false'"
    @click="toggle"
  >
    <svg class="ui-icon ui-menu-toggle-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
      <g class="ui-menu-toggle-lines" stroke-linecap="round">
        <path class="ui-menu-toggle-line" data-line="top" d="M4 7H20" pathLength="1" />
        <path class="ui-menu-toggle-line" data-line="middle" d="M4 12H20" pathLength="1" />
        <path class="ui-menu-toggle-line" data-line="bottom" d="M4 17H20" pathLength="1" />
        <!-- Only the draw animation shows these: the close mark it draws in. -->
        <template v-if="variant === 'draw'">
          <path class="ui-menu-toggle-cross" d="M5 5L19 19" pathLength="1" />
          <path class="ui-menu-toggle-cross" d="M19 5L5 19" pathLength="1" />
        </template>
      </g>
    </svg>
    <span class="ui-visually-hidden"><slot>Menu</slot></span>
  </Button>
</template>
