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
| Hues | `--ui-{blue,red,lime,yellow}-{50…950}`. Add a hue in `tokens.config.mjs` |
| Accent | `--ui-accent-{50…950}` → `blue`. Re-tint the kit by pointing this ramp at another hue |
| Type | `--ui-font-{sans,mono}`, `--ui-weight-{regular,medium,semibold,bold}`, `--ui-text-{xs…4xl}`, `--ui-leading-{xs…4xl}`, `--ui-tracking-{xs…4xl}` (generated, see Typography) |
| Space | `--ui-space-{0,1,2,3,4,5,6,8,10,12,16,20,24}` = n × 4px, plus `--ui-space-px` (generated) |
| Radius | `--ui-radius-{none,xs,sm,md,lg,xl,2xl,3xl,full}` = 0/2/4/8/12/16/20/24px/pill (generated) |
| Motion | `--ui-duration-{fast,normal,slow}`, `--ui-ease-{out,in-out}` |
| Elevation | `--ui-shadow-{sm,md,lg}`; control depth `--ui-shadow-control`, `-pressed`, `-subtle`, `-none` (five layers each, so they animate) |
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

**Typeface:** Geist and Geist Mono (variable, SIL OFL), loaded from Google Fonts in `src/css/index.css`. To self-host, drop that `@import` and serve the files with `@font-face`; the family tokens already name them, with system fallbacks.

**Scale:** modular. `size = baseSize × ratio^step`, rounded to whole px (config: `baseSize` 16, `ratio` 1.2). Line height = size × a multiplier that tightens from 1.5 (smallest) to 1.15 (largest), snapped to a 4px grid. Tracking = −0.006em per step from `md`.

| Step | Size | Line | Tracking |
| --- | --- | --- | --- |
| xs | 11px | 16px | +0.012em |
| sm | 13px | 20px | +0.006em |
| md | 16px | 24px | 0 |
| lg | 19px | 24px | −0.006em |
| xl | 23px | 28px | −0.012em |
| 2xl | 28px | 36px | −0.018em |
| 3xl | 33px | 40px | −0.024em |
| 4xl | 40px | 48px | −0.03em |

Change `ratio` or `baseSize` in the config and run `pnpm tokens` to re-tune every size.

**Roles** (`semantic.css`) are `font` shorthands plus a matching tracking token. Use the `.ui-type-*` classes (`src/css/base/typography.css`), or `font: var(--ui-type-body); letter-spacing: var(--ui-type-body-tracking)`.

| Role | Step | Weight |
| --- | --- | --- |
| `display` | 4xl | semibold |
| `heading-1` / `-2` / `-3` | 3xl / 2xl / xl | semibold |
| `title` | lg | medium |
| `body` (body default) | md | regular |
| `body-sm` | sm | regular |
| `label` | sm | medium |
| `caption` | xs | regular |
| `code` (`code`, `kbd`, `samp`, `pre` default) | sm, mono | regular |

## Spacing and radius roles

Components should prefer these roles (`semantic.css`) over raw steps:

| Role | Value |
| --- | --- |
| `--ui-gap-{xs,sm,md,lg,xl}` | space 1 / 2 / 3 / 4 / 6 (4–24px), between siblings |
| `--ui-inset-control` / `-card` / `-panel` / `-section` | space 3 / 6 / 8 / 12 (12–48px), padding inside containers |
| `--ui-radius-chip` / `-control` / `-card` / `-panel` / `-pill` | sm / md / lg / xl / full (4 / 8 / 12 / 16px / pill) |

## Semantic (`semantic.css`)

Components consume these colour tokens, never palette stops.

| Token | Stop | Notes |
| --- | --- | --- |
| `--ui-surface` | base | page white / dark page background |
| `--ui-surface-raised` | base · **dark** neutral-100 | elevation: raised gets lighter in dark |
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

`light-dark()` remains only for elevation, the handle and danger text. Everything else is one stop.

### Deviations from BoardUI (light)

- Accent fill is accent-600, not 500 (white text 5.26 vs 3.76:1).
- `neutral-500` lightness is 54%, not Tailwind's 55.6%, so muted text stays AA on warm off-whites and muted surfaces.
- Danger text is red-700, not 600 (600 failed on muted and danger surfaces).
- Status surfaces are lime/yellow-100, not 200.
- Border hover is neutral-400, not 300.

Dark values no longer follow BoardUI; they are generated (see above).

## Contrast

`pnpm check:contrast` resolves `semantic.css` through the palette and asserts WCAG pairs in both themes, untinted and with the warm ivory tint. Run it after any token change; it exits non-zero on failure.

- **Required (4.5:1):** text, muted text and danger text on surface / raised / muted; on-accent and on-danger on their fills and hovers; status text on status surfaces; danger text on danger surface.
- **Required (3:1):** focus ring on surface.
- **Advisory (reported, not failing):** subtle/placeholder text (light 2.59, dark 3.40) and `border-strong` (≈1.5) on surface. Both are BoardUI choices for de-emphasised text and decorative borders. Don't use them for anything that must be read or perceived.

Motion, shadow and z-index primitives may be used directly by components. For type, spacing and radius prefer the roles above; raw steps are fine for component-specific sizing (e.g. a button's height).
