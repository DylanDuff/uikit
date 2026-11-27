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
| `state` | `loading`, `success`, `warning`, `error`: ends a spinner (ring, arc, spokes) on a result, see below; other variants only load | `loading` |
| `label` | accessible name (`role="img"`); empty hides it (`aria-hidden`) | the state's name: Loading, Done, Warning, Failed (`loaderLabels`) |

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

## Results (ring, arc, spokes)

Change `state` from `loading` to `success`, `warning` or `error` and the spinner resolves, in three beats:

1. **Close** (`--ui-loader-close`: the morph preset, a spring): it becomes a full ring. Ring: its arc grows round to meet itself (`stroke-dasharray` to `101 0`) while the track fades; the full circle keeps turning, unseen. Arc: a transition can't start from where a keyframe animation is, so the arc fades while a ring (`.ui-loader-result-ring`) draws round from the top. Spokes: they gather into the centre one after another (`scale` with `--ui-motion-morph-stagger`) while the same ring draws round them.
2. **Mark** (`--ui-loader-mark`: reveal, `--ui-loader-mark-stagger` between strokes), starting as the ring settles (75% of the close): success draws a check, error draws a cross, one stroke then the other. Warning's "!" is one gesture: the stroke draws down quickly (toggle preset), the dot lands on a smooth spring as the stroke nears it, overlapping rather than after. The marks are the icon set's own geometry (Solar Linear: `check-circle`, `danger-circle`, `close-circle`), the ring and arc are its r10 circle, and the stroke settles from the loader's weight to `--ui-icon-stroke` as it closes, so a resolved loader is exactly the matching icon at its size. Marks use `pathLength="1"` with a dash of 1 and a gap of 2: an offset of 1.1 hides a stroke, round caps included.
3. **Beat:** success pops (`ui-loader-pop`, scale 1.12), warning's mark tips once about the centre like a struck bell (`ui-loader-tip`), error shakes (`ui-loader-shake`).

The colour moves to `--ui-loader-success-color` / `-warning-color` / `-error-color` (`--ui-success`, `--ui-warning`, `--ui-danger-text`). Set them to `currentColor` where the loader should keep its colour: a solid button (`button.css`) and a toast's icon, which already follows its type (`toast.css`).

Every mark is always in the SVG (`.ui-loader-mark[data-mark]`, hidden), so a state change transitions; a loader that mounts already resolved shows its result at once. Back to `loading`, the mark leaves quickly and the spinner returns. `[data-state]` is set only on the resolving variants.

Uses in the kit: `UiButton feedback` (the pending arc ends on a check or cross) and `UiToaster` (a loading toast resolves). For your own: show `loading`, set the result when the work settles, and keep it up for `loaderResultHold` (1.5s) before moving on. The playground's **Loader results** section (Icons page) shows every spinner in every result, with a Replay button.

**Reduced motion:** the reset in `reset.css` plays each animation once in 0.01ms, so a loader shows its shapes' resting styles, and `loader.css` zeroes the result delays so a result shows at once. Every variant's resting style is a sensible still frame (a quarter arc, faded spokes, a ringed dot…); keep that true when adding a variant.

**Accessibility:** a loader on its own is an image named "Loading". When it shows inside something that already reports it's busy (a pending `UiButton`, which announces "Loading" itself, or a region with `aria-busy="true"`), pass `label=""`.

**Hooks:** `.ui-loader` (`[data-variant]`, `[data-size]`, `[data-tone]`) and its shapes `.ui-loader-track`, `.ui-loader-spin` (anything that turns about the centre), `.ui-loader-arc`, `.ui-loader-spoke`, `.ui-loader-dot`, `.ui-loader-bar`, `.ui-loader-wave`, `.ui-loader-cell`, `.ui-loader-band`; results: `[data-state]`, `.ui-loader-result-ring`, `.ui-loader-mark[data-mark]`, `.ui-loader-mark-stroke`, `.ui-loader-mark-dot`. Staggered shapes read `--ui-loader-index` (set inline). Knobs on the root: `--ui-loader-size`, `--ui-loader-stroke` (24-grid units, 2.5; 2 at `lg`), `--ui-loader-duration` and `--ui-loader-ease` (one cycle, per variant, from the motion presets: `spin` for ring, arc, spokes; `pulse` for pulse; `shimmer` for dots, bars, spiral, sweep), `--ui-loader-step` and `--ui-loader-dim` (dot matrix) and `--ui-loader-color`.

## Adding a variant

1. Add its name to `variants` in `loader.meta.ts`.
2. Draw its shapes in `UiLoader.vue` under a `v-else-if` (24 grid, `stroke="currentColor"` from the root; filled shapes set `fill="currentColor" stroke="none"`).
3. Animate them in `loader.css` with `ui-loader-*` keyframes. SVG shapes transform about the grid's origin, so set `transform-box` (`view-box` to turn about the centre, `fill-box` to scale about the shape itself) and `transform-origin`.
