<script setup lang="ts">
import { computed, ref, watch } from "vue"
import { Listbox, ListboxItem, ListboxItemIcon, ListboxItemIndicator } from "@ui-sdk/vue/listbox"
import UiButton from "@uikit/components/UiButton.vue"
import UiIcon from "@uikit/components/UiIcon.vue"
import { comboboxMeta } from "@uikit/components/combobox.meta"
import { normalizeOptions, type ListOption } from "@uikit/components/options"
import { selectMeta } from "@uikit/components/select.meta"

/*
 * The shared popup layer (popup.css) as working, always-open previews.
 * Real popups live in the browser's top layer, which can't sit inline on
 * the canvas or zoom with it, so each preview pairs its trigger (shown in
 * its open state) with an inline UI SDK Listbox styled with the same popup
 * classes: arrow keys, highlight and selection behave as in the real list.
 * Change popup.css or --ui-popup-* and every popup changes together.
 */
const roles = normalizeOptions(selectMeta.states.selected.props.items as ListOption[])
const frameworks = normalizeOptions(comboboxMeta.states.selected.props.items as ListOption[])

// Select: choosing an item shows it in the trigger.
const role = ref("editor")
const roleLabel = computed(() => roles.find((option) => option.value === role.value)?.label)

// Combobox: typing filters (contains, case-insensitive); choosing fills the input.
const query = ref("")
const framework = ref<string | null>(null)
const matches = computed(() => {
  const text = query.value.trim().toLowerCase()
  return frameworks.filter((option) => option.label.toLowerCase().includes(text))
})
watch(framework, (value) => {
  const chosen = frameworks.find((option) => option.value === value)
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
    : { before: label.slice(0, start), match: label.slice(start, start + text.length), after: label.slice(start + text.length) }
}

// Popover: its buttons work; Copy link confirms in place.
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
      <Listbox v-model:value="role" aria-label="Role" class="ui-popup ui-popup-list popup-preview" data-static>
        <ListboxItem
          v-for="option in roles"
          :key="option.value"
          :value="option.value"
          :disabled="option.disabled"
          class="ui-popup-item"
        >
          <ListboxItemIcon v-if="option.icon" class="ui-popup-item-icon"><UiIcon :name="option.icon" /></ListboxItemIcon>
          <span class="ui-popup-item-text">{{ option.label }}</span>
          <kbd v-if="option.shortcut" class="ui-popup-item-shortcut">{{ option.shortcut }}</kbd>
          <ListboxItemIndicator class="ui-popup-item-indicator"><UiIcon name="check" /></ListboxItemIndicator>
        </ListboxItem>
      </Listbox>
    </div>

    <div class="popup-column">
      <code class="popup-column-title">combobox</code>
      <div class="ui-control ui-combobox-control popup-preview-trigger" data-variant="outline" data-size="md">
        <input v-model="query" class="ui-combobox-input" placeholder="Search frameworks…" aria-label="Framework" />
        <span class="ui-combobox-trigger" data-open aria-hidden="true"><UiIcon name="chevron-down" /></span>
      </div>
      <div class="ui-popup ui-popup-list popup-preview" data-static>
        <Listbox v-if="matches.length" v-model:value="framework" aria-label="Frameworks">
          <ListboxItem
            v-for="option in matches"
            :key="option.value"
            :value="option.value"
            :disabled="option.disabled"
            class="ui-popup-item"
          >
            <span class="ui-popup-item-text">
              {{ highlight(option.label).before }}<mark>{{ highlight(option.label).match }}</mark
              >{{ highlight(option.label).after }}
            </span>
            <ListboxItemIndicator class="ui-popup-item-indicator"><UiIcon name="check" /></ListboxItemIndicator>
          </ListboxItem>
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
          <UiButton size="sm" @click="copied = true">Copy link</UiButton>
        </div>
      </div>
    </div>
  </div>
</template>
