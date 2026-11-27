<script setup lang="ts">
import { computed, ref, watch } from "vue"
import UiButton from "@uikit/components/UiButton.vue"
import UiIcon from "@uikit/components/UiIcon.vue"
import UiLink from "@uikit/components/UiLink.vue"
import SectionPreview from "./SectionPreview.vue"
import { targetOf } from "./searchIndex"

/*
 * The search palette's preview pane for the highlighted result: a live,
 * shrunk render of a section (or a page's outline), then what it is and
 * where its docs are, and the action Enter also runs.
 */
const props = defineProps<{ value: string | null; run: () => void }>()

/*
 * Follow the highlight a beat behind, so holding an arrow key doesn't
 * mount (and throw away) every section on the way.
 */
const settle = 60
const shown = ref(props.value)
let timer: ReturnType<typeof setTimeout> | undefined
watch(
  () => props.value,
  (value) => {
    clearTimeout(timer)
    timer = setTimeout(() => (shown.value = value), settle)
  }
)

const target = computed(() => targetOf(shown.value))
const repository = "https://github.com/DylanDuff/uikit/blob/main/"

/** Rows of the info list: label, then value. */
const details = computed((): [string, string][] => {
  const current = target.value
  if (!current) {
    return []
  }
  if (current.kind === "page") {
    return [["Sections", `${current.page.sections.length}`]]
  }
  const { page, section, meta } = current
  const rows: [string, string][] = [["Page", page.title]]
  if (meta) {
    rows.push(["Variants", meta.variants.join(", ")], ["Sizes", meta.sizes.join(", ")])
  }
  for (const [name, options] of Object.entries(section.controls ?? {})) {
    if (options.length > 1 && !(meta && name === "state")) {
      rows.push([name[0].toUpperCase() + name.slice(1), options.join(", ")])
    }
  }
  if (meta) {
    rows.push(["States", Object.keys(meta.states).join(", ")])
  }
  return rows
})
</script>

<template>
  <template v-if="target">
    <div class="search-preview-stage">
      <SectionPreview v-if="target.kind === 'section'" :key="shown!" :section="target.section" />
      <div v-else class="search-preview-page">
        <UiIcon :name="target.page.icon" />
        <span class="search-preview-page-title">{{ target.page.title }}</span>
        <ul class="search-preview-page-sections">
          <li v-for="section in target.page.sections" :key="section.id">{{ section.title }}</li>
        </ul>
      </div>
    </div>
    <div class="search-preview-info">
      <h3 class="search-preview-title">
        {{ target.kind === "section" ? target.section.title : target.page.title }}
      </h3>
      <dl class="search-preview-details">
        <div v-for="[label, text] in details" :key="label" class="search-preview-detail">
          <dt>{{ label }}</dt>
          <dd>{{ text }}</dd>
        </div>
      </dl>
      <div class="search-preview-actions">
        <UiLink
          v-if="target.kind === 'section' && target.section.docs"
          :href="repository + target.section.docs"
          target="_blank"
          icon-start="file"
        >
          Docs
        </UiLink>
        <UiButton variant="primary" size="sm" icon-end="arrow-right" @click="run()">
          {{ target.kind === "section" ? "Show on canvas" : "Open page" }}
        </UiButton>
      </div>
    </div>
  </template>
</template>
