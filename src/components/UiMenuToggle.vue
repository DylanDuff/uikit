<script setup lang="ts">
import { ref, watch, type PropType } from "vue"
import { Button } from "@ui-sdk/vue/button"
import type { ButtonVariant } from "./button.meta"
import MenuToggleIcon from "./MenuToggleIcon.vue"
import { menuToggleMeta, type MenuToggleSize, type MenuToggleVariant } from "./menu-toggle.meta"
import { themeProps } from "./theme"

/*
 * A square menu button whose three lines animate into a close mark (or a
 * back arrow) while it's expanded. It's UI SDK's Button styled as a kit
 * icon-only button (`buttonVariant`, `size`), reporting its state with
 * aria-expanded; point `aria-controls` at the menu it opens.
 *
 * The drawing is MenuToggleIcon (menu-toggle.css animates its lines); `variant`
 * picks the animation. The default slot is the visually hidden label
 * ("Menu"): keep it the same in both states, screen readers announce
 * expanded or collapsed.
 *
 * `v-model:expanded` controls it; `defaultExpanded` starts it open when
 * uncontrolled. Other attrs (disabled, aria-controls, @click…) go to Button.
 */
const props = defineProps({
  ...themeProps,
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
    :data-theme="theme"
    class="ui-button ui-menu-toggle"
    :data-variant="buttonVariant"
    :data-size="size"
    data-icon-only=""
    :data-animation="variant"
    :aria-expanded="open ? 'true' : 'false'"
    @click="toggle"
  >
    <MenuToggleIcon :variant="variant" />
    <span class="ui-visually-hidden"><slot>Menu</slot></span>
  </Button>
</template>
