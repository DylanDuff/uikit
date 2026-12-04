<script setup lang="ts">
import { computed, nextTick, onMounted, ref, useAttrs, useSlots, type PropType } from "vue"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandItemIcon,
  CommandItemText,
  CommandList,
  CommandSeparator,
  CommandShortcut,
  createCommandController,
} from "@ui-sdk/vue/command"
import { isSeparatorSegment, toSegments, type ListEntry, type ListSegment } from "./options"
import PopupItemContent from "./PopupItemContent.vue"
import UiIcon from "./UiIcon.vue"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/popup.css"
import "../css/components/command.css"
import "../css/components/scrollbar.css"

/*
 * A searchable list of commands: UI SDK's Command, drawn with the shared
 * popup layer (the same items as select, combobox and token suggestions).
 * A search field sits over the list; typing ranks and filters (fuzzy,
 * matched letters marked), arrows move, Enter runs. `items` takes list
 * entries: options with icon, description, keywords and a `shortcut` as
 * keys ("mod+k"), which runs the command while it's mounted and shows as
 * ⌘K or Ctrl+K; plus separators and groups. An option with its own
 * `items` opens them as a nested page (a chevron marks it); a back button
 * in the search row, Backspace in the empty field or Escape returns.
 * `emptyItems` replace the first page while the search is empty (recent
 * or suggested commands); typing searches `items`. Inline as is; in a
 * dialog via UiCommandPalette. Other attrs (@action, v-model:value (the
 * highlighted command), v-model:query, v-model:pages, filter, loop,
 * status, controller…) go to Command; @action receives the value.
 *
 * The `#preview` slot adds a pane beside the list (below 48rem it hides)
 * for the highlighted command: it gets `{ value, run }`, where `run()`
 * runs that command as Enter would.
 */
defineOptions({ inheritAttrs: false })

const props = defineProps({
  ...themeProps,
  items: { type: Array as PropType<ListEntry[]>, required: true },
  emptyItems: { type: Array as PropType<ListEntry[]>, default: undefined },
  placeholder: { type: String, default: "Type a command or search…" },
  /** Names the search field. */
  label: { type: String, default: "Search commands" },
  emptyText: { type: String, default: "No results" },
})

const attrs = useAttrs()
// The back button pops pages through a controller: the caller's, or our own.
const ownController = createCommandController()
const controller = computed(() => (attrs.controller as typeof ownController | undefined) ?? ownController)

/** Segments all the way down, so nested pages render like the first. */
function nest(entries: readonly ListEntry[]): ListSegment[] {
  return toSegments(entries).map((segment) =>
    isSeparatorSegment(segment)
      ? segment
      : { ...segment, items: segment.items.map((option) => (option.items ? { ...option, items: nest(option.items) } : option)) }
  )
}

// The highlighted command, for the preview pane.
const highlighted = ref<string | null>(null)
const previewed = !!useSlots().preview
// The first highlight (auto-highlight) isn't a change; read it once mounted.
onMounted(() => nextTick(() => (highlighted.value ??= controller.value.getValue())))
const run = (value?: string) => controller.value.run(value ?? highlighted.value ?? undefined)

const segments = computed(() => nest(props.items))
const emptySegments = computed(() => (props.emptyItems ? nest(props.emptyItems) : undefined))
const parts = { icon: CommandItemIcon, text: CommandItemText, shortcut: CommandShortcut }
</script>

<template>
  <Command
    v-slot="{ state: command }"
    auto-highlight
    v-bind="$attrs"
    :controller="controller"
    :items="segments"
    :empty-items="emptySegments"
    class="ui-popup ui-command"
    :data-preview="previewed ? '' : undefined"
    :data-theme="theme"
    @value-change="(value: string | null) => (highlighted = value)"
  >
    <div class="ui-command-search">
      <button
        v-if="command.page"
        type="button"
        class="ui-command-back"
        aria-label="Back"
        tabindex="-1"
        @click="controller.pop()"
      >
        <UiIcon name="chevron-left" />
      </button>
      <UiIcon v-else name="search" />
      <CommandInput class="ui-command-input" :placeholder="placeholder" :aria-label="label" />
    </div>
    <CommandEmpty class="ui-popup-empty ui-command-empty">{{ emptyText }}</CommandEmpty>
    <!-- Render from the list's state so it follows the page and the ranked, filtered collection. -->
    <CommandList v-slot="{ state }" class="ui-command-list ui-scrollbar">
      <template v-for="(segment, index) in state.items as ListSegment[]" :key="`${command.page}/${index}`">
        <CommandSeparator v-if="isSeparatorSegment(segment)" class="ui-popup-separator" />
        <CommandGroup v-else class="ui-popup-group">
          <CommandGroupLabel v-if="segment.label" class="ui-popup-group-label">{{ segment.label }}</CommandGroupLabel>
          <CommandItem
            v-for="option in segment.items"
            :key="option.value"
            :value="option.value"
            :label="option.label"
            :keywords="option.keywords"
            :disabled="option.disabled"
            :shortcut="option.shortcut"
            class="ui-popup-item"
          >
            <PopupItemContent :option="option" :parts="parts" labelled-text />
            <UiIcon v-if="option.items" name="chevron-right" class="ui-command-item-chevron" />
          </CommandItem>
        </CommandGroup>
      </template>
    </CommandList>
    <div v-if="previewed" class="ui-command-preview">
      <slot name="preview" :value="highlighted" :run="run" />
    </div>
  </Command>
</template>
