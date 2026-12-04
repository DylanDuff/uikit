<script setup lang="ts">
import { computed, ref, useAttrs, watch, type PropType } from "vue"
import { Button } from "@ui-sdk/vue/button"
import type { ButtonVariant } from "./button.meta"
import MenuToggleIcon from "./MenuToggleIcon.vue"
import { menuToggleMeta, type MenuToggleSize, type MenuToggleVariant } from "./menu-toggle.meta"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/button.css"
import "../css/components/menu-toggle.css"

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
 * A caller's @click joins the toggle in one handler: two listeners would
 * reach Button as an array, which it doesn't run (e.g. under UiTooltip).
 */
defineOptions({ inheritAttrs: false })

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

const attrs = useAttrs()
// Everything but @click, which toggle() runs.
const buttonAttrs = computed(() => {
  const { onClick: _click, ...rest } = attrs
  return rest
})

function toggle(event: MouseEvent) {
  const click = attrs.onClick as ((event: MouseEvent) => void) | ((event: MouseEvent) => void)[] | undefined
  for (const handler of [click ?? []].flat()) {
    handler(event)
  }
  const next = !open.value
  if (props.expanded === undefined) {
    open.value = next
  }
  emit("update:expanded", next)
}
</script>

<template>
  <Button
    v-bind="buttonAttrs"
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
