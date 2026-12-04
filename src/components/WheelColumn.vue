<script setup lang="ts">
import { onBeforeUnmount, onMounted, useTemplateRef, type PropType } from "vue"
import { bindScrollPicker } from "@ui-sdk/core"
import { Listbox, ListboxItem } from "@ui-sdk/vue/listbox"
import { useWheelProjection, type WheelProjection } from "./wheel"
import "../css/layers.css"
import "../css/components/wheel.css"

export interface WheelOption {
  value: string
  label: string
  /** Shown greyed; a scroll that stops on it settles on the nearest enabled option. */
  disabled?: boolean
}

/*
 * One drum of a wheel picker: a UI SDK Listbox (one tab stop, arrow keys,
 * Home / End, typing) made to pick by scrolling with bindScrollPicker, so
 * the option at the centre is the value. Native scroll snap does the
 * snapping and momentum; the picker writes --picker-offset on every
 * option each frame and wheel.css draws the cylinder from it, on the
 * option's label: the picker measures the options themselves, so they
 * must stay untransformed. Used by
 * UiDateWheel; a time picker would stack these the same way. Attrs (the
 * column's aria-label) go to the Listbox.
 */
defineOptions({ inheritAttrs: false })

const props = defineProps({
  items: { type: Array as PropType<WheelOption[]>, required: true },
  value: { type: String, default: null },
  disabled: { type: Boolean, default: false },
  readOnly: { type: Boolean, default: false },
  /** Real 3D or flat drum (wheel.ts); unset follows provideWheelProjection, else 3D. */
  projection: { type: String as PropType<WheelProjection>, default: undefined },
})

const emit = defineEmits<{ "update:value": [value: string] }>()

const projection = useWheelProjection(() => props.projection)
const holder = useTemplateRef<HTMLElement>("holder")
let unbind: (() => void) | undefined

function select(value: string) {
  if (!props.disabled && !props.readOnly && value !== props.value) {
    emit("update:value", value)
  }
}

/*
 * The picker only scrolls when the list selects something, so start the
 * list on its value ourselves (offsetTop ignores the drum's transforms).
 */
function centre(list: HTMLElement) {
  const selected = list.querySelector<HTMLElement>("[data-selected]")
  if (selected) {
    list.scrollTop = selected.offsetTop - (list.clientHeight - selected.offsetHeight) / 2
  }
}

onMounted(() => {
  const list = holder.value?.querySelector<HTMLElement>('[role="listbox"]')
  if (list) {
    centre(list)
    unbind = bindScrollPicker(list, { onSelect: (index) => select(props.items[index].value) })
  }
})
onBeforeUnmount(() => unbind?.())
</script>

<template>
  <div ref="holder" class="ui-wheel" :data-projection="projection">
    <Listbox
      v-bind="$attrs"
      class="ui-wheel-list"
      :value="value"
      :keep-in-view="false"
      :disabled="disabled"
      :read-only="readOnly"
      @value-change="(next: string | null) => next && select(next)"
    >
      <ListboxItem
        v-for="item in items"
        :key="item.value"
        :value="item.value"
        :label="item.label"
        :disabled="item.disabled"
        class="ui-wheel-item"
      >
        <span class="ui-wheel-label">{{ item.label }}</span>
      </ListboxItem>
    </Listbox>
  </div>
</template>
