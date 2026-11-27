# Tokens

All tokens are CSS custom properties prefixed `--ui-`.

Colour is built in three files:

| File | What | Edited by |
| --- | --- | --- |
| `src/css/tokens/palette.css` | Every colour stop as `light-dark(<light>, <dark>)` | **Generated**: `pnpm tokens` |
| `src/css/tokens/scales.css` | Typography, spacing and radius scales | **Generated**: `pnpm tokens` |
| `src/css/tokens/primitives.css` | White/black, neutral tint knobs, `--ui-base`, accent alias, non-colour scales | Hand |
| `src/css/tokens/semantic.css` | Roles components consume (`--ui-surface`, `--ui-text-muted`…) | Hand |

The source of truth for every generated token is `scripts/tokens.config.mjs`. `pnpm tokens` writes `palette.css`, `scales.css` and `src/tokens/tokens.json`, which is exported as `uikit/tokens.json` and holds the palette (light/dark oklch + hex), typography, space and radius as data: the raw-data API. Never hand-edit the outputs.

## Stops have one job in both themes

Light values are Tailwind v4's OKLCH palette (MIT, as used by [BoardUI](https://www.boardui.com/components/color)). Dark values are **generated** so each stop does the same job against a dark page. A semantic role therefore maps to one stop, and the stop switches value with the theme.

| Stop | Job | Dark lightness: hues | Dark lightness: neutral | Dark chroma (× hue's peak) |
| --- | --- | --- | --- | --- |
| 50 | page background tint | 18.2% (`#121212`) | 18.2% | 0.1 |
| 100 | muted surface | 22.5% | 22.5% | 0.15 |
| 200 | tertiary surface, border | 27% | 27% | 0.22 |
| 300 | strong border, disabled text | 33% | 33% | 0.4 |
| 400 | subtle text, placeholder, hover border | 48% | 52% | max (gamut) |
| 500 | muted text, focus ring | 52% | 62% | max |
| 600 | solid fill (white text) | 55% | 64% | max |
| 700 | solid hover, light danger text | 57% | 69% | max |
| 800 | status text, dark danger text | 80% | 80% | max |
| 900 | strong text | 90% | 90% | 0.35 |
| 950 | strongest text | 97% | 97% | 0.12 |

Hues and neutrals have separate dark curves because they carry different roles. Neutrals carry text, so muted text at 500 must read on the page. Hues carry solids, so 600 is a deep, vivid fill that takes **white text in both themes**: blue `#155dff` is 5.18:1, red 5.45:1. "max" means a factor above 1, which the generator clamps to the most chroma sRGB allows at that lightness, so dark colours stay vivid, not pastel.

Dark hue = the same light stop's hue (Tailwind hues drift along a scale), then chroma is clamped into sRGB. Dark solids are therefore deep and vivid with white text, and dark surfaces stay close to neutral.

To tune, edit `darkLightness` / `darkChroma` in the config, run `pnpm tokens`, check the playground in dark mode, then run `pnpm check:contrast`.

## Primitive (`primitives.css` + `palette.css`)

| Group | Tokens |
| --- | --- |
| Base | `--ui-white`, `--ui-black`, `--ui-base` (light: tintable page white; dark: `neutral-50`) |
| Neutral | `--ui-neutral-{50…950}` (tintable), plus `--ui-neutral-0` / `--ui-neutral-1000`: pure white / black in both themes, never tinted |
| Hues | `--ui-{blue,red,lime,yellow,cyan,rose,purple}-{50…950}` (cyan and rose for chips and status dots; purple is a palette-only scale, e.g. as the accent source). Add a hue in `tokens.config.mjs` |
| Accent | `--ui-accent-{50…950}`: not a scale of its own but a stop-for-stop reference to one hue scale (`blue` by default). Re-tint the kit by pointing them at another hue; the playground's inkwell toolbar and Colour section do this live |
| Type | `--ui-font-{sans,mono}`, `--ui-weight-{regular,medium,semibold,bold}`, per style `--ui-font-size-*`, `--ui-line-height-*`, `--ui-tracking-*`, `--ui-type-*-{weight}` (generated, see Typography) |
| Space | `--ui-space-{0,1,2,3,4,5,6,8,10,12,16,20,24}` = n × 4px, plus `--ui-space-px` (generated) |
| Radius | `--ui-radius-{none,xs,sm,md,lg,xl,2xl,3xl,full}` = 0/2/4/8/12/16/20/24px/pill (generated) |
| Motion | `--ui-duration-*`, `--ui-ease-*`, presets `--ui-motion-*` (`motion.css`, generated, see Motion) |
| Elevation | Scale `--ui-shadow-{none,xs,sm,md,lg,xl}`, roles `--ui-shadow-{resting,popover,overlay,frame,well,outline,focus,focus-inset,focus-halo}`, control depth `--ui-shadow-control*` (see Shadows) |
| Z-index | `--ui-z-{dropdown,overlay,modal,toast,tooltip}` |

## Neutral tint and base white

Neutrals are pure grey by default. Three knobs on `:root` tint them toward a hue from the palette:

| Knob | Default | Effect |
| --- | --- | --- |
| `--ui-tint` | `var(--ui-accent-500)` | Colour whose **hue** every neutral stop takes. Hue drifts along Tailwind scales, so pick a specific stop |
| `--ui-tint-chroma` | `0` | Peak tint strength. `0` = pure grey |
| `--ui-base-lightness` | `100%` | Lightness of the light-mode page white (`--ui-base`). Below 100% gives an off-white |

```css
/* Warm ivory: --ui-base = #faf9f5, matching anthropic.com */
:root {
  --ui-tint: var(--ui-yellow-300); /* hue 98, as Anthropic's greys (95-100) */
  --ui-tint-chroma: 0.0135;
  --ui-base-lightness: 98.2%;
}
```

Strength is `--ui-tint-chroma ×` a per-stop weight (`tokens.config.mjs`). Light weights follow Anthropic's warm grey scale; dark weights keep dark surfaces nearly grey:

| Stop | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950 | base |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Light × | 0.4 | 0.7 | 1 | 1 | 0.95 | 0.75 | 0.5 | 0.38 | 0.27 | 0.19 | 0.15 | 0.4 |
| Dark × | 0.2 | 0.25 | 0.3 | 0.35 | 0.45 | 0.5 | 0.5 | 0.45 | 0.4 | 0.3 | 0.2 | (= 50) |

- Built with relative colour syntax: `oklch(from var(--ui-tint) <L> calc(var(--ui-tint-chroma) * <weight>) h)`. Since palette stops are themselves `light-dark()`, the origin colour resolves per theme. This works in Chrome; Safari is not yet verified.
- Override on `:root` only. The neutrals resolve there, so setting the knobs on a subtree has no effect.
- The playground's palette section has live controls that print the CSS to paste.

## Typography

**Typefaces:** Geist Sans, Geist Serif and Geist Mono (variable, 100–900, SIL OFL 1.1), self-hosted. `pnpm fonts` copies the woff2 files and the licence from Vercel's `geist` package (a dev dependency) into `src/fonts/geist/`, and `src/css/fonts.css` declares them with `@font-face`. Geist Serif isn't on Google Fonts. The package blocks deep imports, so the files are vendored rather than referenced from `node_modules`.

**Typeface is a third axis**, alongside style and weight. Add `.ui-font-{sans,serif,mono}` to the element or any ancestor. It swaps the face and applies that face's tracking adjustment while keeping the style's size and line height:

| Face | Tracking = style tracking × scale + offset |
| --- | --- |
| sans | × 1 + 0 (the reference) |
| serif | × 0.6 + 0.004em: keeps less of the display tightening, opens small text slightly |
| mono | × 0.25 − 0.01em: fixed pitch, so it barely follows the scale |

Tune these in `typography.fonts` in the config. Tokens: `--ui-font-{face}`, `--ui-font-{face}-tracking-scale`, `--ui-font-{face}-tracking-offset`.

**Structure:** borrowed from BoardUI. There are 13 type styles, each a composite of size, line height and tracking, generated in 4 weights (regular 400, medium 500, semibold 600, bold 700). One class sets all of the metrics together; colour is applied separately with the semantic text tokens:

```html
<span class="ui-text-body-medium" style="color: var(--ui-text-muted)">Label</span>
```

```css
.card-title {
  font: var(--ui-type-title-2-semibold);
  letter-spacing: var(--ui-tracking-title-2);
}
```

| Token | Example |
| --- | --- |
| `.ui-text-{style}-{weight}` | class: all metrics + typeface-aware tracking (`src/css/base/typography.css`, generated) |
| `--ui-type-{style}-{weight}` | `font` shorthand composite in sans (shorthand tokens resolve on `:root`, so they can't follow `.ui-font-*`; use the classes for that) |
| `--ui-font-size-{style}`, `--ui-line-height-{style}`, `--ui-tracking-{style}` | individual metrics (e.g. component size knobs) |
| `--ui-type-code`, `.ui-text-code` | body-2 metrics in Geist Mono (also the default for `code`, `kbd`, `samp`, `pre`) |

The body defaults to `body-regular`.

**Sizes** are a modular scale, `size = baseSize × ratio^step`, rounded to whole px (config: `baseSize` 14, `ratio` 1.2). Small styles sit on half steps and displays on quarter steps, so the styles from caption up to Title 1 land on BoardUI's sizes exactly. Line height is the size × a multiplier that loosens from 1.25 (top) to 1.45 (bottom), snapped to 2px. Tracking opens below body (−0.012em per step) and tightens above it (−0.004em per step).

| Style | Step | Size / line | Tracking | Purpose |
| --- | --- | --- | --- | --- |
| `large-title` | 8.25 | 63 / 78 | −0.033em | Hero numerals and marketing-scale headings |
| `display-1` | 7.5 | 55 / 70 | −0.03em | Full-page hero headings |
| `display-2` | 6.75 | 48 / 62 | −0.027em | Large section heroes |
| `display-3` | 5.75 | 40 / 52 | −0.023em | Prominent stats and page heroes |
| `display-4` | 4.5 | 32 / 42 | −0.018em | Page titles; the largest style inside an app shell |
| `title-1` | 3 | 24 / 32 | −0.012em | Card headline figures |
| `title-2` | 2 | 20 / 28 | −0.008em | Section headings inside pages and panels |
| `title-3` | 1.5 | 18 / 24 | −0.006em | Sub-section headings |
| `headline` | 0.75 | 16 / 22 | −0.003em | Emphasised body copy and lead paragraphs |
| `body` | 0 | 14 / 20 | 0 | Default UI text: labels, table cells, navigation |
| `body-2` | −0.5 | 13 / 18 | +0.006em | Dense contexts: compact tables, secondary descriptions |
| `caption-1` | −1 | 12 / 18 | +0.012em | Axis labels, unit suffixes, timestamps |
| `caption-2` | −1.5 | 11 / 16 | +0.018em | The smallest legible annotations: badges, fine print |

Change `ratio` or `baseSize` in `typography` in the config and run `pnpm tokens` to re-tune every style.

**Component sizes** map to styles: `sm` → caption-1, `md` → body, `lg` → headline.

## Spacing and radius roles

Components should prefer these roles (`semantic.css`) over raw steps:

| Role | Value |
| --- | --- |
| `--ui-gap-{xs,sm,md,lg,xl}` | space 1 / 2 / 3 / 4 / 6 (4–24px), between siblings |
| `--ui-inset-control` / `-card` / `-panel` / `-section` | space 3 / 6 / 8 / 12 (12–48px), padding inside containers |
| `--ui-radius-chip` / `-control` / `-card` / `-panel` / `-pill` | sm / md / lg / xl / full (4 / 8 / 12 / 16px / pill) |
| `--ui-control-height-{sm,md,lg}` | 28 / 36 / 44px, shared by buttons, inputs and select triggers |

### Nested radius

When a rounded surface sits inside another near its corner, the curves stay concentric: **inner radius = outer radius − the gap between their edges** (padding plus any border). Equivalently, a frame drawn around content takes outer = inner + gap. Only corners that face the container's corners count (a popup's first and last items, a button at a toolbar's end), not items in the middle of a list.

CSS has no functions yet, so each container writes the formula once, as a knob its corner children read:

| Container | Knob | Formula | Read by |
| --- | --- | --- | --- |
| `.ui-control` | `--ui-control-nested-radius` | control − space-1 − 1px rim | `.ui-control-button`, the colour picker trigger's swatch button |
| `.ui-popup` | `--ui-popup-nested-radius` | popup − inset − 1px | first and last `.ui-popup-item` corners |
| `.ui-segments` | (inline) | segments − inset | `.ui-segment`, the indicator |
| `.ui-accordion[data-variant="contained"]` | (inline) | card − space-1 | items |
| `.ui-sidebar[data-variant="inset"]` | `--ui-sidebar-nested-radius` | sidebar radius − inset − 1px | the collapse toggle, header/footer controls (e.g. a workspace switcher) |
| `.ui-offcanvas[data-variant="floating"]` | `--ui-offcanvas-nested-radius` | `--ui-offcanvas-outer-radius` − gutter (unset: panel radius) | the card itself |
| `.ui-morph-menu` | `--ui-morph-menu-dock-radius`, `--ui-morph-menu-nested-radius` | pill radius − dock inset; pill radius − panel inset | the toggle and dock buttons; the panel's rows |
| `.ui-app-shell[data-framed][data-variant="inset"]` | `--ui-app-shell-frame-radius` | card + gutter + 1px (outward) | the shell's own corners |
| `.ui-code` | (inline) | card − space-1 − 1px | `.ui-code-copy` |
| `.ui-color-picker-panel` | (inline) | popup − panel inset − 1px | the area's top corners |
| `.canvas-toolbar` (playground) | `--ui-button-radius` | card − space-1 − 1px | toolbar buttons |

`UiButton` reads `--ui-button-radius` (default `--ui-radius-control`), so a container can nest the buttons it holds by setting it. A new container: write the formula from its own radius and inset knobs (so they stay in sync when the knobs change), name it `--ui-<name>-nested-radius` when children in other files read it, and add a row here.

## Motion

Built like typography: two primitive scales and a family of presets, one per job, generated into `src/css/tokens/motion.css` (and `tokens.json` under `motion`) from `motion` in `scripts/tokens.config.mjs`. Presets share one ease-out family and one duration scale, so they feel related, and each is tuned to how often it's seen and what it's for. The values follow Emil Kowalski's guidance (the aiforui.dev `animate` and `choreograph` skills):

- UI motion stays under 300ms; only drawers, page reveals and spring morphs (the morph menu, toasts) run longer.
- Enters and exits both ease out. Never `ease-in` on UI: it delays the moment the user is watching.
- Exits are quicker than entrances (roughly half): the user has already moved on.
- Hover and colour use plain `ease`; constant motion (spinners, sweeps) is `linear`.
- Staggers are 30-80ms per item and under ~300ms in total.
- Animate `transform`/`opacity` (and `translate`/`scale`); height only where nothing else works (accordion, sidebar).
- Keyboard-driven interactions used 100+ times a day shouldn't animate at all.

**Durations** `--ui-duration-*`: `instant` 100, `fast` 150, `normal` 200, `moderate` 250, `slow` 350, `slower` 500ms.

**Easings** `--ui-ease-*`:

| Name | Value | For |
| --- | --- | --- |
| `linear` | `linear` | Spinners, progress sweeps |
| `standard` | `ease` | Hover and colour |
| `out` | `cubic-bezier(0.23, 1, 0.32, 1)` | The default: entering, exiting, responding |
| `in-out` | `cubic-bezier(0.77, 0, 0.175, 1)` | Moving between two places on screen |
| `drawer` | `cubic-bezier(0.32, 0.72, 0, 1)` | iOS-style sheet curve for long travel |
| `spring-smooth` | spring, bounce 0 | Physical, no overshoot: drags released, size changes |
| `spring` | spring, bounce 0.14 | A slight overshoot (about 0.5%): shape morphs, menus |
| `spring-bouncy` | spring, bounce 0.3 | Visible bounce, rare moments only |

The generator solves each spring (`bounce` = 1 − damping ratio, as in Motion) and samples it into a `linear()` easing, simplified to within 0.2% of the curve and normalised so the spring has come to rest (within 0.1%) at 100%. A transition's duration is then its time to rest, so a spring takes any duration. A `linear()` spring can't carry velocity through an interruption the way a JS spring does; use a JS spring (Motion) for drags and gestures.

**Presets** `--ui-motion-{name}`: each is `<duration> <easing>`, ready for a transition, plus `-duration` and `-ease` longhands, `-exit` / `-exit-duration` where it has an exit phase, and `-stagger` where items enter in sequence.

| Preset | Easing | Enter (ms) | Exit (ms) | Stagger (ms) | For |
| --- | --- | --- | --- | --- | --- |
| `hover` | standard | 150 | | | Hover tints, link underlines, colour changes, focus rims |
| `press` | out | 150 | | | Press feedback, thumbs and beads scaling |
| `toggle` | out | 200 | | | Switches, checkboxes, radios |
| `tooltip` | out | 150 | 100 | | Tooltips, hover cards |
| `popover` | out | 200 | 150 | | Dropdowns, selects, comboboxes, popovers |
| `dialog` | out | 250 | 150 | | Modals and their backdrop |
| `drawer` | drawer | 500 | 350 | 30 | Off-canvas menus and sheets |
| `expand` | out | 250 | | | Accordions, disclosures, sidebar collapse |
| `move` | in-out | 250 | | | Indicators and elements travelling on screen |
| `count` | spring-smooth | 250 | | | Digits rolling to a new value (`UiNumber`, NumberFlow; read in script, see [number](components/number.md)) |
| `reveal` | out | 350 | | 50 | Content entering the page |
| `morph` | spring | 300 | 420 | 15 | Shapes that spring between sizes (the morph menu); a collapse rests later, so its exit is longer |
| `swap` | spring-smooth | 250 | 150 | | A label sliding to new text while its box resizes to fit: tooltip content changes (see [tooltip](components/tooltip.md#content-changes)) |
| `sway` | spring-bouncy | 700 | | | Hanging labels swinging back upright after a drag: the slider's value tooltip (see [slider](components/slider.md#value-tooltip)) |
| `toast` | spring | 400 | 200 | | Toasts entering, restacking, fanning out and springing back from a swipe (see [toast](components/toast.md)) |
| `spin` | linear | 700 loop | | | Spinners |
| `pulse` | out | 2000 loop | | | Live status dots |
| `shimmer` | in-out | 1400 loop | | | Indeterminate progress, skeletons |

```css
.thing {
  transition: opacity var(--ui-motion-popover), scale var(--ui-motion-popover);
}

.thing[data-ending-style] {
  transition-duration: var(--ui-motion-popover-exit-duration);
}

.list-item {
  transition-delay: calc(var(--index) * var(--ui-motion-reveal-stagger));
}
```

A component that wants a knob of its own maps it onto a preset (`--ui-accordion-duration: var(--ui-motion-expand-duration)`), like its other knobs. Reduced motion is handled once, in `base/reset.css`. Add or retune a preset in `tokens.config.mjs` and run `pnpm tokens`. The playground's Foundations page shows every easing (a curve graph with a dot riding it, and a ball on a rail) and every preset at its real timing.

## Shadows

Built like motion: a primitive scale, then one role per job, all in `primitives.css` on `:root, [data-theme]` so a pinned subtree resets them. Every layer has its own light and dark strength (`light-dark()`; dark needs much heavier drops to read on a near-black page). Glass overrides the scale and popover at the end of `semantic.css`: each adds `--ui-glass-shadow` (`0 0 0 1px` + `0 0 10px` black 30%) so panes separate from the photo. The playground's Foundations page shows every level and role on cards, in each theme.

**Scale** `--ui-shadow-*`: `none` (flat, `0 0 transparent` so it still animates), `xs` contact, `sm` lifted, `md` raised, `lg` overlay, `xl` highest.

**Roles**: components use these, never a hand-written shadow.

| Role | Maps to | For |
| --- | --- | --- |
| `--ui-shadow-resting` | `xs` | Fields, segment indicators, the current sidebar item, raised list items |
| `--ui-shadow-popover` | its own short, soft drop + contact | Menus, selects, tooltips, toasts, the morph menu (via `--ui-popup-shadow`) |
| `--ui-shadow-overlay` | `lg` | Dialogs, off-canvas drawers over a dim |
| `--ui-shadow-frame` | `md` | Browser frame, showcase cards |
| `--ui-shadow-control`, `-pressed`, `-subtle`, `-none` | five layers each, so they animate | Solid buttons (lit from above), pressed, knobs and thumbs |
| `--ui-shadow-well` | `inset 0 1px 2px` shade 10% | Switch tracks, segmented tracks, checkbox and radio boxes |
| `--ui-shadow-outline` | `inset 0 0 0 1px` shade 12% | Hairline inside colour fields (picker area, swatches) |
| `--ui-shadow-focus` | `0 0 0 2px` focus ring | Items, links, rows, nav |
| `--ui-shadow-focus-inset` | `inset 0 0 0 2px` focus ring | Clipped or edge-to-edge parts (accordion trigger, code lines, wheels) |
| `--ui-shadow-focus-halo` | `0 0 0 3px` focus ring 50% | Form controls and buttons (with a tinted rim) |
| `--ui-edge-shadow` | `xs` (glass: `--ui-glass-shadow`) | Pane outlines, paired with `--ui-edge` |

Components that compose a shadow (a ring plus a role, like `.ui-control`'s `var(--ui-control-shadow), var(--ui-control-ring)`) keep each part a token. One-off rings in a component's own colour (avatar rings, chart swatches, the inkwell's colour ring, the calendar's two-ring offset focus) stay local. Add or retune a role here, never per component.

## Scrollbars

`--ui-scrollbar-size` (12px gutter), `--ui-scrollbar-thumb-size` (4px at rest), `--ui-scrollbar-thumb-size-hover` (8px under the pointer), `--ui-scrollbar-thumb` / `--ui-scrollbar-thumb-hover` (colours) and `--ui-scrollbar-transition` (the fade, on the `hover` preset), consumed by `.ui-scrollbar`. Table and mechanics in [components/scrollbar.md](components/scrollbar.md).

## Themes: light, dark and glass

`[data-theme="light|dark|glass"]` on any element (or a component's `theme` prop, `src/components/theme.ts`) pins its subtree to a theme; light is the default. Light and dark are colour schemes: every stop is `light-dark()`, so they switch with `color-scheme`. **Glass** is a material on the light scheme: frosted panels over whatever is behind them (a photo, a canvas). Its block at the end of `semantic.css` is the one place roles are overridden; the roles and the elevation shadows are declared on `:root` and again on every `[data-theme]`, so a light or dark subtree inside glass resets them.

| Role | Glass | Why |
| --- | --- | --- |
| `--ui-surface` / `-raised` | base at 75% / 80% | panels: the page white made translucent |
| `--ui-surface-pane` | neutral-100 at 74% | a muted region standing on the page (sidebar, inset shell backdrop). Muted in light and dark |
| `--ui-surface-selected` | base at 92% | a lifted segment or current item |
| `--ui-surface-muted` / `-tertiary` / `-hover` / `-active` / `-disabled` | neutral-950 at 5 / 9 / 6 / 10 / 4% | fills that sit on a panel: a tint of the text colour, so they read on any panel |
| `--ui-text-muted` | neutral-700 | darker than light's 500 to hold AA over a dark backdrop |
| `--ui-text-subtle`, `-placeholder`, `-disabled` | neutral-500, 500, 400 | |
| `--ui-link` / `-hover`, `--ui-danger-text`, `--ui-focus-ring` | accent-900 / 950, red-800, accent-600 | coloured text one step darker for the same reason |
| `--ui-code-*` syntax | each hue's 900 | |
| `--ui-chart-{1…6}` | accent-700, rose-700, cyan-700, yellow-700, purple-800, lime-800 | one step darker than light, same order |
| `--ui-border` / `-strong` / `-hover` | neutral-950 at 10 / 16 / 26% | dividers and control outlines, visible on light and dark photos |
| `--ui-edge` | `--ui-glass-border` (white at 50%) | the outline of a pane or floating surface |
| `--ui-edge-shadow` | `--ui-glass-shadow` | `0 0 0 1px` black 30% + `0 0 10px` black 30%: a dark ring outside the white rim, so the pane separates from the layer below |
| `--ui-shadow-xs` / `-sm` | a specular `inset 0 1px 0` white edge + a soft drop | controls |
| `--ui-shadow-md` / `-lg` / `-xl` / `-popover` | `--ui-glass-shadow` + a drop | floating layers |
| `--ui-backdrop` | `blur(--ui-glass-blur) saturate(--ui-glass-saturation) contrast(--ui-glass-contrast) brightness(--ui-glass-brightness)`: 24px, 180%, 0.6, 1.25 | `none` outside glass |

New roles used by every theme:

| Role | Light / dark | Use |
| --- | --- | --- |
| `--ui-surface-pane` | `--ui-surface-muted` | sidebars, the inset app shell's backdrop |
| `--ui-surface-solid` | base | the page colour, always opaque: marks and knobs cut out of a text-coloured fill (neutral switch, checkbox, radio), never translucent even in glass |
| `--ui-edge` / `--ui-edge-shadow` | `--ui-border` / `--ui-shadow-xs` | pane outlines: popups (`--ui-popup-border`), sidebar, app shell card and frame, off-canvas drawer, browser frame, calendar |
| `--ui-backdrop` | `none` | `backdrop-filter` on floating surfaces: popups (and the command palette, morph menu), dialogs and sheets, toasts, sidebar, off-canvas drawer |

**Which surfaces blur.** Floating and navigation surfaces apply `backdrop-filter: var(--ui-backdrop)`; content cards and controls don't (a blur inside a blurred pane only re-blurs the pane, and costs GPU time per element). Text on glass must sit on a surface that applies `--ui-backdrop`: a floating surface, or a page panel that sets it (the playground's canvas sections do).

**Legibility.** The backdrop filter compresses what's behind towards a light mid-tone: `contrast(0.6) brightness(1.25)` maps black to 25% and white to 100%, so a dark photo can't sink the panel. Tune the material with the four `--ui-glass-*` knobs on the `[data-theme="glass"]` element (they resolve there); keep contrast and brightness plain numbers, since the contrast check reads them.

**Scoping glass.** `theme="glass"` on a component frosts just that component; on the root, the whole interface. A glass subtree needs something behind it to refract: the playground loads an Unsplash photo behind the canvas in glass ([playground](playground.md#glass-backdrop)).

## Semantic (`semantic.css`)

Components consume these colour tokens, never palette stops. Glass overrides are in [Themes](#themes-light-dark-and-glass).

| Token | Stop | Notes |
| --- | --- | --- |
| `--ui-surface` | base | page white / dark page background |
| `--ui-surface-raised` | base · **dark** neutral-100 | elevation: raised gets lighter in dark |
| `--ui-surface-selected` | base · **dark** neutral-200 | a selected segment lifted off a muted track (raised = muted in dark) |
| `--ui-surface-muted` | neutral-100 | |
| `--ui-surface-tertiary` | neutral-200 | |
| `--ui-surface-hover` | neutral-100 · **dark** 200 | one step further in dark so it shows on raised surfaces |
| `--ui-surface-active` | neutral-200 · **dark** 300 | |
| `--ui-surface-disabled` | neutral-100 | |
| `--ui-handle` | neutral-0 · **dark** neutral-950 | slider thumbs, switch knobs: light in both themes |
| `--ui-text` | neutral-950 | |
| `--ui-text-muted` | neutral-500 | |
| `--ui-text-subtle`, `--ui-text-placeholder` | neutral-400 | |
| `--ui-text-disabled` | neutral-300 | |
| `--ui-text-on-accent`, `--ui-text-on-danger` | white | solids are deep in both themes |
| `--ui-border` | neutral-200 | |
| `--ui-border-strong` | neutral-300 | |
| `--ui-border-hover` | neutral-400 | |
| `--ui-shade` | black | for darker rims: `color-mix(in oklab, <fill>, var(--ui-shade) 15%)`. Mix in oklab, since black's hue 0 skews oklch mixes |
| `--ui-accent` / `-hover` | accent-600 / 700 | |
| `--ui-focus-ring` | accent-500 | |
| `--ui-danger` / `-hover` | red-600 / 700 | |
| `--ui-danger-text` | red-700 · **dark** red-800 | dark 700 is a solid hover, too dim as text |
| `--ui-danger-surface` | red-100 | |
| `--ui-success` / `-surface` | lime-800 / 100 | |
| `--ui-warning` / `-surface` | yellow-800 / 100 | |
| `--ui-warning-solid` | yellow-500 | a warning fill (meters past their warning threshold); non-text |
| `--ui-info` / `-surface` | blue-800 / 100 | info toasts (icon, rich colours) |
| `--ui-chart-{1…6}` | accent-600, rose-600, cyan-600, yellow-600, purple-700, lime-700 | categorical chart series in a fixed order, checked for colour-blind separation; marks only (see [charts](components/chart.md)) |
| `--ui-chart-grid` / `-baseline` / `-tick` | border / border-strong / text-muted | chart structure |
| `--ui-code-bg`, `--ui-code-{keyword,string,literal,function,type}` | muted surface; rose / lime / yellow / blue / cyan-800 | code block surface and syntax colours (see [code block](components/code-block.md)) |

`light-dark()` remains only for elevation, the handle and danger text. Everything else is one stop.

### Deviations from BoardUI (light)

- Accent fill is accent-600, not 500 (white text 5.26 vs 3.76:1).
- `neutral-500` lightness is 54%, not Tailwind's 55.6%, so muted text stays AA on warm off-whites and muted surfaces.
- Danger text is red-700, not 600 (600 failed on muted and danger surfaces).
- Status surfaces are lime/yellow-100, not 200.
- Border hover is neutral-400, not 300.

Dark values no longer follow BoardUI; they are generated (see above).

## Contrast

`pnpm check:contrast` resolves `semantic.css` through the palette and asserts WCAG pairs in all three themes, untinted and with the warm ivory tint. Run it after any token change; it exits non-zero on failure.

Glass is translucent, so each pair is measured over the worst backdrops, pure black and pure white, each put through the glass backdrop filter, and the lower ratio is reported. Panels (`surface`, `surface-raised`, `surface-pane`) are composited straight over the backdrop; other translucent fills over a `surface` panel over it. The parser understands `var()`, `light-dark(var(), var())` and `color-mix(in oklab, var() N%, transparent)`; keep glass roles to those forms.

- **Required (4.5:1):** text, muted text and danger text on surface / raised / muted; on-accent and on-danger on their fills and hovers; status text on status surfaces; danger text on danger surface.
- **Required (3:1):** focus ring on surface.
- **Required (4.5:1):** text and muted text on `surface-pane`.
- **Advisory (reported, not failing):** subtle/placeholder text (light 2.59, dark 3.40, glass 3.25) and `border-strong` (≈1.5) on surface. Both are BoardUI choices for de-emphasised text and decorative borders. Don't use them for anything that must be read or perceived.

Z-index primitives may be used directly by components; for shadows use the roles (see Shadows) and for motion the presets (see Motion). For type, spacing and radius prefer the roles above; raw steps are fine for component-specific sizing (e.g. a button's height).
