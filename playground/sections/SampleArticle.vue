<script setup lang="ts">
import type { PropType } from "vue"
import UiCodeBlock from "@uikit/components/UiCodeBlock.vue"
import UiProse from "@uikit/components/UiProse.vue"
import UiProseHeading from "@uikit/components/UiProseHeading.vue"
import type { ProseSize } from "@uikit/components/prose.meta"

/*
 * A docs page in UiProse that uses every element the prose layer styles:
 * headings h1 to h6 (h2/h3 with anchors, for the table of contents),
 * lead, inline marks, links (in-page ones scroll the article's frame), lists (nested, ordered, task), quote, code
 * (UiCodeBlock and a plain <pre>), keys, a table, a figure, a rule, a
 * disclosure, a definition list and GitHub-style footnotes. Shown on
 * Foundations (Prose) and spied on by the table of contents (Blocks).
 */
defineProps({
  size: { type: String as PropType<ProseSize>, default: "md" },
})

const tokenSample = `.ui-card {
  padding: var(--ui-inset-card);
  border-radius: var(--ui-radius-card);
  background: var(--ui-surface-raised);
  color: var(--ui-text);
}`

const motionSample = `.ui-popover[data-ending-style] {
  transition: opacity var(--ui-motion-popover-exit);
}`

// A swatch strip drawn as an image, so the figure needs no network.
const swatches = ["#f4f4f5", "#d4d4d8", "#a1a1aa", "#71717a", "#3f3f46", "#18181b"]
const figure = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 160">${swatches
    .map((fill, index) => `<rect x="${index * 100}" width="100" height="160" fill="${fill}"/>`)
    .join("")}</svg>`,
)}`
</script>

<template>
  <UiProse as="article" :size="size">
    <h1>Design tokens</h1>
    <p class="ui-prose-lead">How the kit names its decisions, and how components read them.</p>

    <UiProseHeading id="why-tokens">Why tokens</UiProseHeading>
    <p>
      A token is a name for a design decision. Components ask for the decision (the
      <em>muted text colour</em>, the gap between controls) rather than the value, so a theme can change the value in
      one place. See the <a href="#primitives">primitives</a> below, or the
      <a href="https://github.com/DylanDuff/uikit">source on GitHub</a>.
    </p>
    <p>
      The kit keeps two layers: primitives hold the raw scales, semantic roles give them meaning. Components only ever
      read the <strong>second layer</strong>, and a role like <code>--ui-surface</code> maps to exactly one stop.<sup
        ><a id="fnref-1" href="#fn-1" data-footnote-ref aria-describedby="footnote-label">1</a></sup
      >
    </p>

    <UiProseHeading id="primitives" :level="3">Primitives</UiProseHeading>
    <p>
      Colour stops run from 50 to 950 and keep one job in both themes. Spacing and radius step on a 4px grid. The scales
      are generated: edit the config and run <kbd>pnpm</kbd>
      <kbd>tokens</kbd>, never the output.
    </p>
    <ul>
      <li>Neutral and hue scales, 50 to 950</li>
      <li>
        Spacing, radius and type
        <ul>
          <li>Type sizes are modular: 14 × 1.2<sup>step</sup></li>
          <li>Leading loosens as text gets smaller</li>
        </ul>
      </li>
      <li>Motion durations and easing curves</li>
    </ul>

    <UiProseHeading id="semantic-roles" :level="3">Semantic roles</UiProseHeading>
    <p>
      A role maps to one stop. Light and dark differ only in <code>color-scheme</code>, so a subtree can pin its own
      theme without a separate block of overrides.
      <mark>Never write a dark-mode block.</mark>
    </p>
    <UiCodeBlock :code="tokenSample" language="css" filename="card.css" />

    <UiProseHeading id="building-a-component">Building a component</UiProseHeading>
    <p>
      Each component is a thin wrapper over a headless part. It adds a class, a variant and a size, and lets props,
      attrs and events fall through to the part underneath.
    </p>
    <ol>
      <li>Read the part's docs in <code>node_modules/@ui-sdk/vue/docs</code>.</li>
      <li>Declare variants, sizes and states in a meta file.</li>
      <li>
        Write the wrapper and one CSS file:
        <ol>
          <li>knobs on the root class,</li>
          <li>variants that only reassign knobs.</li>
        </ol>
      </li>
    </ol>

    <UiProseHeading id="variants-and-sizes" :level="3">Variants and sizes</UiProseHeading>
    <p>
      Variants are declared once. The wrapper types its props from them, and the playground draws every combination, so
      adding a variant is one line plus its CSS rule.
    </p>
    <table>
      <thead>
        <tr>
          <th>Size</th>
          <th>Text</th>
          <th>Height</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code>sm</code></td>
          <td>caption-1, for dense toolbars and tables</td>
          <td>28px</td>
        </tr>
        <tr>
          <td><code>md</code></td>
          <td>body, the default everywhere</td>
          <td>36px</td>
        </tr>
        <tr>
          <td><code>lg</code></td>
          <td>headline, for touch-first and marketing pages</td>
          <td>44px</td>
        </tr>
      </tbody>
    </table>

    <UiProseHeading id="states" :level="3">States</UiProseHeading>
    <p>Hover, press, disabled and pending are styled from the part's own data attributes. Before shipping:</p>
    <ul class="contains-task-list">
      <li class="task-list-item"><input type="checkbox" checked disabled /> Every transition uses a preset</li>
      <li class="task-list-item"><input type="checkbox" checked disabled /> Contrast passes in all three themes</li>
      <li class="task-list-item"><input type="checkbox" disabled /> Docs updated in <code>docs/components</code></li>
    </ul>

    <UiProseHeading id="motion">Motion</UiProseHeading>
    <blockquote>
      <p>Enter and exit both ease out, exits are quicker, and UI motion stays under 300ms.</p>
      <footer>From the kit's motion rules</footer>
    </blockquote>
    <p>Every transition uses a preset named for its job. An exit reads its own preset:</p>
    <pre><code>{{ motionSample }}</code></pre>

    <UiProseHeading id="presets" :level="3">Presets</UiProseHeading>
    <p>
      Hover and press are quick; popovers and dialogs take a little longer; drawers follow the drag. Staggers sit
      between 30 and 80ms per item.
    </p>
    <h4>Springs</h4>
    <p>Springs are generated as <code>linear()</code> curves that rest at 100%, so they take any duration.</p>
    <h5>Reduced motion</h5>
    <p>Movement becomes an instant change; fades may stay.</p>
    <h6>Further reading</h6>
    <p>The motion table in <code>docs/tokens.md</code>.</p>

    <UiProseHeading id="theming">Theming</UiProseHeading>
    <figure>
      <img :src="figure" alt="Six neutral swatches from light to dark" width="600" height="160" />
      <figcaption>Neutral stops 100 to 900: each keeps one job in every theme.</figcaption>
    </figure>
    <dl>
      <dt>Light</dt>
      <dd>The default; the OS preference is deliberately ignored.</dd>
      <dt>Dark</dt>
      <dd>The same roles over the dark scheme.</dd>
      <dt>Glass</dt>
      <dd>A material on the light scheme: translucent panes and a backdrop blur.</dd>
    </dl>

    <UiProseHeading id="glass" :level="3">Glass</UiProseHeading>
    <details>
      <summary>Why don't content cards blur?</summary>
      <p>
        Floating and navigation surfaces blur what's behind them; content cards and controls stay flat, so text over
        them keeps its contrast.
      </p>
    </details>

    <hr />

    <UiProseHeading id="next-steps">Next steps</UiProseHeading>
    <p>
      Read the component notes in <code>docs/components</code> for each part's hooks and knobs. Press <kbd>⌘</kbd> <kbd
        >K</kbd
      >
      to search the playground.
    </p>

    <section data-footnotes class="footnotes">
      <h2 id="footnote-label" class="sr-only" data-toc-skip>Footnotes</h2>
      <ol>
        <li id="fn-1">
          <p>
            Except elevation, handles and danger text, which pair two stops with
            <code>light-dark()</code>.
            <a href="#fnref-1" data-footnote-backref aria-label="Back to reference 1">↩</a>
          </p>
        </li>
      </ol>
    </section>
  </UiProse>
</template>
