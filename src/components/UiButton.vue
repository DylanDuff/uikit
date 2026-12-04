<script setup lang="ts">
import { computed, ref, useAttrs, type PropType } from "vue"
import { Button } from "@ui-sdk/vue/button"
import ButtonContent from "./ButtonContent.vue"
import { buttonHooks } from "./button"
import { iconLabelProps } from "./icons"
import { buttonMeta, type ButtonSize, type ButtonVariant } from "./button.meta"
import { loaderResultHold, type LoaderState } from "./loader.meta"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/button.css"

/*
 * Thin wrapper over UI SDK's Button. Behaviour (pending, disabled, link
 * rendering, a11y) comes from UI SDK; this adds only styling hooks and
 * icons (`iconStart`, `iconEnd`, or `icon` for a square icon-only button
 * whose slot text becomes its hidden label). All other props, attrs and
 * @click fall through to Button. Variants/sizes are declared in button.meta.ts.
 *
 * `feedback`: when an async @click settles, the pending arc closes into a
 * check (or a cross if it rejects) and holds it for a beat before the
 * label returns. The button stays pending through that beat, so it still
 * ignores presses; the handler's result (or rejection) passes through.
 */
defineOptions({ inheritAttrs: false })

const props = defineProps({
  ...themeProps,
  variant: { type: String as PropType<ButtonVariant>, default: buttonMeta.defaults.variant },
  size: { type: String as PropType<ButtonSize>, default: buttonMeta.defaults.size },
  feedback: { type: Boolean, default: false },
  ...iconLabelProps,
})

const attrs = useAttrs()
const result = ref<LoaderState>("loading")
const hold = () => new Promise((resolve) => setTimeout(resolve, loaderResultHold))

/** Ends an async click on a result; anything else passes through untouched. */
async function settle(outcome: Promise<unknown>) {
  try {
    const value = await outcome
    result.value = "success"
    await hold()
    return value
  } catch (error) {
    result.value = "error"
    await hold()
    throw error
  }
}

/** The attrs for Button: with `feedback`, @click is wrapped so pending lasts through the result. */
const buttonAttrs = computed(() => {
  const click = attrs.onClick
  if (!props.feedback || typeof click !== "function") {
    return attrs
  }
  return {
    ...attrs,
    onClick: (event: MouseEvent) => {
      result.value = "loading"
      const outcome = click(event)
      return outcome instanceof Promise ? settle(outcome) : outcome
    },
  }
})
</script>

<template>
  <Button class="ui-button" v-bind="{ ...buttonAttrs, ...buttonHooks(props) }" :data-theme="theme">
    <template v-if="$slots.render" #render="slotProps">
      <slot name="render" v-bind="slotProps" />
    </template>
    <template #default="slotProps">
      <ButtonContent :icon="icon" :icon-start="iconStart" :icon-end="iconEnd" :loader-state="result">
        <slot v-bind="slotProps" />
      </ButtonContent>
    </template>
  </Button>
</template>
