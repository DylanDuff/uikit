<script setup lang="ts">
import { ref } from "vue"
import UiBrowserFrame from "@uikit/components/UiBrowserFrame.vue"
import UiTableOfContents from "@uikit/components/UiTableOfContents.vue"
import type { TableOfContentsSize, TableOfContentsVariant } from "@uikit/components/table-of-contents.meta"
import { useSectionControl } from "../canvas/sectionState"

/*
 * A docs page in a browser frame: a long article scrolling inside the
 * frame, with a sticky UiTableOfContents read from its h2/h3 headings.
 * The spy watches the frame's scroller (not the window); scroll the page
 * or press an entry. Pickers set the variant, size, how many levels show,
 * and whether sub-entries show only for the section being read.
 */
const variant = useSectionControl("variant", "rail")
const size = useSectionControl("size", "md")
const depth = useSectionControl("depth", "all levels")
const subItems = useSectionControl("sub-items", "always shown")

const page = ref<HTMLElement | null>(null)
const article = ref<HTMLElement | null>(null)

interface Block {
  heading: string
  level: 2 | 3
  paragraphs: string[]
}

const blocks: Block[] = [
  {
    heading: "Why tokens",
    level: 2,
    paragraphs: [
      "A token is a name for a design decision. Components ask for the decision (the muted text colour, the gap between controls) rather than the value, so a theme can change the value in one place.",
      "The kit keeps two layers: primitives hold the raw scales, semantic roles give them meaning. Components only ever read the second layer.",
    ],
  },
  {
    heading: "Primitives",
    level: 3,
    paragraphs: [
      "Colour stops run from 50 to 950 and keep one job in both themes: 50 is the page, 600 the solid fill, 950 body text. Spacing and radius scales step on a 4px grid.",
    ],
  },
  {
    heading: "Semantic roles",
    level: 3,
    paragraphs: [
      "A role maps to one stop: --ui-surface, --ui-text-muted, --ui-border. Light and dark differ only in colour-scheme, so a subtree can pin its own theme without a separate block of overrides.",
    ],
  },
  {
    heading: "Building a component",
    level: 2,
    paragraphs: [
      "Each component is a thin wrapper over a headless part. It adds a class, a variant and a size, and lets props, attrs and events fall through to the part underneath.",
      "Behaviour lives in the part; looks live in one CSS file per component, timed by the motion presets and spaced by the role tokens.",
    ],
  },
  {
    heading: "Variants and sizes",
    level: 3,
    paragraphs: [
      "Variants are declared once in a meta file. The wrapper types its props from it, and the playground draws every combination from it, so adding a variant is one line plus its CSS rule.",
    ],
  },
  {
    heading: "States",
    level: 3,
    paragraphs: [
      "Hover, press, disabled and pending are styled from the part's own data attributes. Nothing is mirrored into component state just to style it.",
    ],
  },
  {
    heading: "Motion",
    level: 2,
    paragraphs: [
      "Every transition uses a preset named for its job: hover, press, move, reveal. Each preset is a duration and an easing curve, with a quicker exit where one applies.",
      "Enter and exit both ease out, UI motion stays under 300ms, and reduced motion swaps movement for an instant change.",
    ],
  },
  {
    heading: "Presets",
    level: 3,
    paragraphs: [
      "Hover and press are quick; popovers and dialogs take a little longer; drawers follow the drag. Staggers sit between 30 and 80ms per item.",
    ],
  },
  {
    heading: "Springs",
    level: 3,
    paragraphs: [
      "Springs are generated as linear() curves that rest at 100%, so they take any duration and never overshoot their final state.",
    ],
  },
  {
    heading: "Theming",
    level: 2,
    paragraphs: [
      "Light is the default; dark and glass are opt-in on any subtree through data-theme. Glass is a material over the light scheme: translucent panes, a white rim and a backdrop blur on floating surfaces.",
    ],
  },
  {
    heading: "Glass",
    level: 3,
    paragraphs: [
      "Floating and navigation surfaces blur what's behind them; content cards and controls stay flat so text over them keeps its contrast.",
    ],
  },
  {
    heading: "Next steps",
    level: 2,
    paragraphs: ["Read the component notes in docs/components for each part's hooks and knobs."],
  },
]
</script>

<template>
  <UiBrowserFrame url="https://docs.acme.com/guides/tokens" title="Acme docs: design tokens" class="toc-demo canvas-scroll">
    <div ref="page" class="toc-demo-page ui-scrollbar">
      <article ref="article" class="toc-demo-article">
        <h1 class="toc-demo-title">Design tokens</h1>
        <p class="toc-demo-lede">How the kit names its decisions, and how components read them.</p>
        <template v-for="block in blocks" :key="block.heading">
          <component :is="`h${block.level}`" :class="`toc-demo-h${block.level}`">{{ block.heading }}</component>
          <p v-for="(paragraph, index) in block.paragraphs" :key="index" class="toc-demo-paragraph">{{ paragraph }}</p>
        </template>
      </article>
      <aside class="toc-demo-aside">
        <UiTableOfContents
          :content="article"
          :container="page"
          :variant="variant as TableOfContentsVariant"
          :size="size as TableOfContentsSize"
          :depth="depth === 'top level' ? 1 : Infinity"
          :collapse="subItems === 'active section'"
        />
      </aside>
    </div>
  </UiBrowserFrame>
</template>
