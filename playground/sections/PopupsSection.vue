<script setup lang="ts">
import { computed, ref, watch } from "vue"
import {
  Listbox,
  ListboxGroup,
  ListboxGroupLabel,
  ListboxItem,
  ListboxItemIcon,
  ListboxItemIndicator,
  ListboxSeparator,
} from "@ui-sdk/vue/listbox"
import PopupItemContent from "@uikit/components/PopupItemContent.vue"
import UiButton from "@uikit/components/UiButton.vue"
import UiIcon from "@uikit/components/UiIcon.vue"
import { comboboxMeta } from "@uikit/components/combobox.meta"
import {
  flattenOptions,
  isSeparatorSegment,
  toSegments,
  type ListEntry,
  type ListSegment,
} from "@uikit/components/options"
import { selectMeta } from "@uikit/components/select.meta"

/*
 * The shared popup layer (popup.css) as working, always-open previews.
 * Real popups live in the browser's top layer, which can't sit inline on
 * the canvas or zoom with it, so each preview pairs its trigger (shown in
 * its open state) with an inline UI SDK Listbox styled with the same popup
 * classes and item content: arrow keys, highlight, selection, segments.
 * Change popup.css or --ui-popup-* and every popup changes together.
 */
const parts = { icon: ListboxItemIcon, text: "span", indicator: ListboxItemIndicator }

const roleEntries = selectMeta.states.selected.props.items as ListEntry[]
const roleSegments = toSegments(roleEntries)
const role = ref("editor")
const roleLabel = computed(() => flattenOptions(roleEntries).find((option) => option.value === role.value)?.label)

const frameworkEntries = comboboxMeta.states.selected.props.items as ListEntry[]
const query = ref("")
const framework = ref<string | null>(null)

/** Filter within segments (case-insensitive contains), dropping empty groups and stray dividers. */
const frameworkSegments = computed(() => {
  const text = query.value.trim().toLowerCase()
  const kept = toSegments(frameworkEntries)
    .map((segment) =>
      isSeparatorSegment(segment)
        ? segment
        : { ...segment, items: segment.items.filter((option) => option.label.toLowerCase().includes(text)) }
    )
    .filter((segment) => isSeparatorSegment(segment) || segment.items.length > 0)
  return kept.filter(
    (segment, index) =>
      !isSeparatorSegment(segment) || (index > 0 && index < kept.length - 1 && !isSeparatorSegment(kept[index + 1]))
  ) as ListSegment[]
})

watch(framework, (value) => {
  const chosen = flattenOptions(frameworkEntries).find((option) => option.value === value)
  if (chosen) {
    query.value = chosen.label
  }
})

/** Splits a label around the typed text so the match can be marked. */
function highlight(label: string) {
  const text = query.value.trim()
  const start = text ? label.toLowerCase().indexOf(text.toLowerCase()) : -1
  return start < 0
    ? { before: label, match: "", after: "" }
    : {
        before: label.slice(0, start),
        match: label.slice(start, start + text.length),
        after: label.slice(start + text.length),
      }
}

const copied = ref(false)
</script>

<template>
  <div class="popup-columns">
    <div class="popup-column">
      <code class="popup-column-title">select menu</code>
      <div class="ui-control ui-select-trigger popup-preview-trigger" data-open data-variant="outline" data-size="md">
        <span class="ui-select-value">{{ roleLabel }}</span>
        <UiIcon name="chevron-down" class="ui-select-chevron" />
      </div>
      <Listbox v-model:value="role" aria-label="Role" class="ui-popup ui-popup-list ui-scrollbar popup-preview" data-static>
        <template v-for="(segment, index) in roleSegments" :key="index">
          <ListboxSeparator v-if="isSeparatorSegment(segment)" class="ui-popup-separator" />
          <ListboxGroup v-else class="ui-popup-group">
            <ListboxGroupLabel v-if="segment.label" class="ui-popup-group-label">{{ segment.label }}</ListboxGroupLabel>
            <ListboxItem
              v-for="option in segment.items"
              :key="option.value"
              :value="option.value"
              :disabled="option.disabled"
              class="ui-popup-item"
            >
              <PopupItemContent :option="option" :parts="parts" />
            </ListboxItem>
          </ListboxGroup>
        </template>
      </Listbox>
    </div>

    <div class="popup-column">
      <code class="popup-column-title">combobox</code>
      <div class="ui-control ui-combobox-control popup-preview-trigger" data-variant="outline" data-size="md">
        <input v-model="query" class="ui-control-input" placeholder="Search frameworks…" aria-label="Framework" />
        <span class="ui-control-button ui-combobox-trigger" data-open aria-hidden="true"><UiIcon name="chevron-down" /></span>
      </div>
      <div class="ui-popup ui-popup-list ui-scrollbar popup-preview" data-static>
        <Listbox v-if="frameworkSegments.length" v-model:value="framework" aria-label="Frameworks">
          <template v-for="(segment, index) in frameworkSegments" :key="index">
            <ListboxSeparator v-if="isSeparatorSegment(segment)" class="ui-popup-separator" />
            <ListboxGroup v-else class="ui-popup-group">
              <ListboxGroupLabel v-if="segment.label" class="ui-popup-group-label">{{ segment.label }}</ListboxGroupLabel>
              <ListboxItem
                v-for="option in segment.items"
                :key="option.value"
                :value="option.value"
                :disabled="option.disabled"
                class="ui-popup-item"
              >
                <PopupItemContent :option="option" :parts="parts">
                  {{ highlight(option.label).before }}<mark>{{ highlight(option.label).match }}</mark
                  >{{ highlight(option.label).after }}
                </PopupItemContent>
              </ListboxItem>
            </ListboxGroup>
          </template>
        </Listbox>
        <div v-else class="ui-popup-empty" data-empty>No results</div>
      </div>
    </div>

    <div class="popup-column">
      <code class="popup-column-title">popover</code>
      <span class="ui-button popup-preview-trigger" data-variant="secondary" data-size="md" data-open>Share</span>
      <div class="ui-popup ui-popup-panel popup-preview" data-static role="dialog" aria-label="Share this page">
        <p class="ui-popup-title">Share this page</p>
        <p class="ui-popup-description">
          {{ copied ? "Link copied." : "Anyone with the link can view it." }}
        </p>
        <div class="ui-popup-actions">
          <UiButton variant="ghost" size="sm" @click="copied = false">Cancel</UiButton>
          <UiButton size="sm" @click="copied = true">Copy Link</UiButton>
        </div>
      </div>
    </div>
  </div>
</template>
