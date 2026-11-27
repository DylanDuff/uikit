# Loader

`src/components/UiLoader.vue` is an animated loading indicator. Each variant is **one SVG** on the 24 grid whose own shapes animate with CSS (no HTML boxes styled into shapes). CSS: `src/css/components/loader.css`. Meta: `loader.meta.ts`. It's shown on the playground's **Icons** page.

```vue
<UiLoader />
<UiLoader variant="dots" size="sm" tone="muted" />
<UiLoader variant="arc" size="lg" tone="accent" label="Loading results" />
<!-- Inside something that already says it's busy: hidden from screen readers. -->
<UiLoader label="" />
```

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | `ring`, `arc`, `spokes`, `dots`, `bars`, `pulse`, `matrix`, `sweep`, `spiral` | `ring` |
| `size` | `sm` `md` `lg`: 16 / 24 / 32px (`--ui-space-4/6/8`) | `md` |
| `tone` | `current` (currentColor, follows the text or button it's in), `accent`, `muted` | `current` |
| `label` | accessible name (`role="img"`); empty hides it (`aria-hidden`) | `"Loading"` |

| Variant | Drawing | Motion |
| --- | --- | --- |
| `ring` | quarter arc over a 20% track | the arc turns |
| `arc` | a single stroke | grows and shrinks (dasharray/dashoffset) while turning |
| `spokes` | eight strokes round the centre | a bright spoke runs round, the rest fade behind it |
| `dots` | three dots | hop in turn |
| `bars` | four vertical bars | stretch from their middles, staggered (equaliser) |
| `pulse` | a dot and two rings | the rings grow out and fade, half a cycle apart |
| `matrix` | 3 × 3 dot matrix | a soft diagonal wave: each diagonal flashes in turn from the top left to the bottom right with a fading trail, back to back, so it reads as one continuous wave (after BoardUI's agent thinking "dot wave": 120ms a step, 600ms a cycle) |
| `sweep` | 3 × 3 dot matrix | a hard-edged bar of light, masked over dimmed dots, glides corner to corner and back (ping-pong); no trail, partial dots light as it passes |
| `spiral` | 3 × 3 dot matrix | the outside ring lights clockwise from the top left, then the centre, then rests |

**Dot matrix:** for `matrix` and `spiral`, `UiLoader.vue` gives each of the nine dots (`.ui-loader-cell`) its step in the sequence (`matrixSteps`: a function of column and row); dots on one step light together. Every dot runs the same `ui-loader-flash` keyframes (flash to full, fade back to `--ui-loader-dim` over the next few steps), delayed by step × `--ui-loader-step`; a cycle longer than the steps rests. A new stepped pattern is one more entry in `matrixSteps` and the meta. `sweep` draws the grid twice, dimmed (`.ui-loader-grid-dim`) and lit (`.ui-loader-grid-lit`), the lit copy masked to `.ui-loader-band`, a rect turned to lie along the anti-diagonal whose `translate` alternates across it.

**Reduced motion:** the reset in `reset.css` plays each animation once in 0.01ms, so a loader shows its shapes' resting styles. Every variant's resting style is a sensible still frame (a quarter arc, faded spokes, a ringed dot…); keep that true when adding a variant.

**Accessibility:** a loader on its own is an image named "Loading". When it shows inside something that already reports it's busy (a pending `UiButton`, which announces "Loading" itself, or a region with `aria-busy="true"`), pass `label=""`.

**Hooks:** `.ui-loader` (`[data-variant]`, `[data-size]`, `[data-tone]`) and its shapes `.ui-loader-track`, `.ui-loader-spin` (anything that turns about the centre), `.ui-loader-arc`, `.ui-loader-spoke`, `.ui-loader-dot`, `.ui-loader-bar`, `.ui-loader-wave`, `.ui-loader-cell`, `.ui-loader-band`. Staggered shapes read `--ui-loader-index` (set inline). Knobs on the root: `--ui-loader-size`, `--ui-loader-stroke` (24-grid units, 2.5; 2 at `lg`), `--ui-loader-duration` and `--ui-loader-ease` (one cycle, per variant, from the motion presets: `spin` for ring, arc, spokes; `pulse` for pulse; `shimmer` for dots, bars, spiral, sweep), `--ui-loader-step` and `--ui-loader-dim` (dot matrix) and `--ui-loader-color`.

## Adding a variant

1. Add its name to `variants` in `loader.meta.ts`.
2. Draw its shapes in `UiLoader.vue` under a `v-else-if` (24 grid, `stroke="currentColor"` from the root; filled shapes set `fill="currentColor" stroke="none"`).
3. Animate them in `loader.css` with `ui-loader-*` keyframes. SVG shapes transform about the grid's origin, so set `transform-box` (`view-box` to turn about the centre, `fill-box` to scale about the shape itself) and `transform-origin`.
