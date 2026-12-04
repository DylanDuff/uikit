<script setup lang="ts">
import { nextTick, onMounted, ref, watch, type ComponentPublicInstance, type PropType } from "vue"
import { ColorPickerChannelInput, type ColorChannel } from "@ui-sdk/vue/color-picker"
import AnimatedNumberField from "./AnimatedNumberField.vue"
import "../css/layers.css"
import "../css/components/control.css"

/*
 * One colour channel as a number field whose digits roll when the colour
 * changes elsewhere (the area, a slider, a preset, its arrow keys): UI
 * SDK's ColorPickerChannelInput in an AnimatedNumberField. The channel's
 * number, in the units the input shows (0-255, degrees, %), is read back
 * from the input's own text whenever `color` (the picker's value)
 * changes, so it always matches what the input would show. Other attrs
 * (aria-label…) go to the input. Used by UiColorPicker and its fields.
 */
defineOptions({ inheritAttrs: false })

const props = defineProps({
  channel: { type: String as PropType<ColorChannel>, required: true },
  /** The picker's value: the channel is re-read when it changes. */
  color: { type: String, default: undefined },
  align: { type: String as PropType<"start" | "center" | "end">, default: "center" },
})

const field = ref<ComponentPublicInstance>()
const number = ref<number | null>(null)

function read() {
  const text = (field.value?.$el as HTMLElement | undefined)?.querySelector("input")?.value ?? ""
  const parsed = Number.parseFloat(text)
  number.value = Number.isNaN(parsed) ? null : parsed
}

onMounted(read)
watch(() => [props.color, props.channel], () => nextTick(read), { flush: "post" })
</script>

<template>
  <AnimatedNumberField ref="field" :value="number" :align="align">
    <ColorPickerChannelInput v-bind="$attrs" :channel="channel" class="ui-control-input" />
  </AnimatedNumberField>
</template>
