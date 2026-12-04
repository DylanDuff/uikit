<script setup lang="ts">
import { computed, onBeforeUnmount, ref, type PropType } from "vue"
import { highlightLines, type CodeLanguage } from "./code"
import UiIcon from "./UiIcon.vue"
import UiTooltip from "./UiTooltip.vue"
import { themeProps } from "./theme"
import "../css/layers.css"
import "../css/components/code.css"
import "../css/components/scrollbar.css"

/*
 * A read-only code block: a <pre><code> with static syntax highlighting
 * from CodeMirror's parsers (code.ts; no editor is loaded), line numbers,
 * highlighted lines, and a header with the filename (or language) and a
 * copy button. Long lines scroll sideways unless `wrap`. The markup is
 * plain spans, so it renders on the server and selects like text.
 */
const props = defineProps({
  ...themeProps,
  code: { type: String, required: true },
  language: { type: String as PropType<CodeLanguage>, default: "text" },
  /** Shown in the header; falls back to the language. */
  filename: { type: String, default: undefined },
  lineNumbers: { type: Boolean, default: true },
  /** 1-based lines to mark, e.g. [3, 4]. */
  highlight: { type: Array as PropType<number[]>, default: () => [] },
  /** Wrap long lines instead of scrolling. */
  wrap: { type: Boolean, default: false },
  copyable: { type: Boolean, default: true },
  /** Hide the header (filename and copy button). */
  bare: { type: Boolean, default: false },
})

const lines = computed(() => highlightLines(props.code, props.language))
const caption = computed(() => props.filename ?? (props.language === "text" ? undefined : props.language))

const copied = ref(false)
let resetTimer: ReturnType<typeof setTimeout> | undefined
/** Copies text; falls back to a selected textarea where the async clipboard is refused. */
async function writeClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const field = document.createElement("textarea")
    field.value = text
    field.setAttribute("readonly", "")
    field.style.cssText = "position:fixed;opacity:0;pointer-events:none"
    document.body.append(field)
    field.select()
    const done = document.execCommand("copy")
    field.remove()
    return done
  }
}

async function copy() {
  if (!(await writeClipboard(props.code.replace(/\n$/, "")))) {
    return
  }
  copied.value = true
  clearTimeout(resetTimer)
  resetTimer = setTimeout(() => (copied.value = false), 1500)
}
onBeforeUnmount(() => clearTimeout(resetTimer))
</script>

<template>
  <figure
    :data-theme="theme"
    class="ui-code"
    :data-line-numbers="lineNumbers || undefined"
    :data-wrap="wrap || undefined"
    :data-language="language"
  >
    <figcaption v-if="!bare && (caption || copyable)" class="ui-code-header">
      <span class="ui-code-caption">{{ caption }}</span>
      <!-- The tooltip stays open on press and turns into "Copied". -->
      <UiTooltip v-if="copyable" :content="copied ? 'Copied' : 'Copy code'" :close-on-press="false" type="label">
        <button type="button" class="ui-code-copy" :data-copied="copied || undefined" @click="copy">
          <UiIcon :name="copied ? 'check' : 'copy'" />
        </button>
      </UiTooltip>
    </figcaption>
    <pre class="ui-code-pre ui-scrollbar" tabindex="0"><code class="ui-code-body"><span
      v-for="(line, index) in lines"
      :key="index"
      class="ui-code-line"
      :data-highlighted="highlight.includes(index + 1) || undefined"
    ><span v-if="lineNumbers" class="ui-code-gutter" aria-hidden="true">{{ index + 1 }}</span><span class="ui-code-text"><span
      v-for="(run, runIndex) in line"
      :key="runIndex"
      :class="run.classes || undefined"
    >{{ run.text }}</span></span></span></code></pre>
  </figure>
</template>
