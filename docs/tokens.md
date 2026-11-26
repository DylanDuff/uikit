# Tokens

All tokens are CSS custom properties prefixed `--ui-`.

Colour follows [BoardUI's colour system](https://www.boardui.com/components/color): Tailwind v4's default OKLCH palette for the primitives, and BoardUI's light/dark choices for each semantic role. We keep our own `--ui-*` role names; `semantic.css` notes which BoardUI token each role mirrors.

## Primitive (`primitives.css`)

| Group | Tokens |
| --- | --- |
| Base | `--ui-white`, `--ui-black`, `--ui-base` (tintable page white, see below) |
| Neutral | `--ui-neutral-0` / `--ui-neutral-1000` (pure white / black, never tinted), `--ui-neutral-{50…950}` plus `--ui-neutral-925` (BoardUI's dark canvas). Tintable, see below |
| Hues | `--ui-{blue,red,lime,yellow}-{50…950}`: only hues the semantic layer uses. Copy others from Tailwind's `theme.css` when needed |
| Accent | `--ui-accent-{50…950}` → `blue`. Re-tint the kit by pointing this ramp at another hue |
| Space | `--ui-space-{0,1,2,3,4,5,6,8,10,12,16}` (4px base, rem) |
| Radius | `--ui-radius-{sm,md,lg,full}` |
| Type | `--ui-font-{sans,mono}`, `--ui-text-{xs…2xl}`, `--ui-weight-*`, `--ui-leading-*` |
| Motion | `--ui-duration-{fast,normal,slow}`, `--ui-ease-{out,in-out}` |
| Elevation | `--ui-shadow-{sm,md,lg}` |
| Z-index | `--ui-z-{dropdown,overlay,modal,toast,tooltip}` |

## Neutral tint and base white

Neutrals are pure grey by default. Three knobs on `:root` tint them toward a hue from the palette:

| Knob | Default | Effect |
| --- | --- | --- |
| `--ui-tint` | `var(--ui-accent-500)` | Colour whose **hue** every neutral stop takes. Hue drifts along Tailwind scales, so pick a specific stop |
| `--ui-tint-chroma` | `0` | Peak tint strength (at 200/300). `0` = pure grey |
| `--ui-base-lightness` | `100%` | Lightness of `--ui-base`, the white that light-mode `--ui-surface` and `--ui-surface-raised` use. Below 100% gives an off-white |

```css
/* Warm ivory: --ui-base = #faf9f5, matching anthropic.com */
:root {
  --ui-tint: var(--ui-yellow-300); /* hue 98, as Anthropic's greys (95-100) */
  --ui-tint-chroma: 0.0135;
  --ui-base-lightness: 98.2%;
}
```

Strength tapers per stop, modelled on Anthropic's warm grey scale (strongest in the light greys, nearly grey in the darks):

| Stop | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 925 | 950 | base |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| × chroma | 0.4 | 0.7 | 1 | 1 | 0.95 | 0.75 | 0.5 | 0.38 | 0.27 | 0.19 | 0.17 | 0.15 | 0.4 |

- Built with relative colour syntax: `oklch(from var(--ui-tint) <stop L> var(--ui-tint-chroma) h)`. Each stop keeps its Tailwind lightness, so contrast ratios barely move.
- Override on `:root` only. The neutrals resolve there, so setting the knobs on a subtree has no effect.
- `--ui-neutral-0` / `--ui-white` and `--ui-neutral-1000` / `--ui-black` are always pure, whatever the tint.
- The playground's palette section has live controls that print the CSS to paste.

## Semantic (`semantic.css`)

Components consume these colour tokens, never primitive colours.

| Token | Light | Dark | BoardUI role |
| --- | --- | --- | --- |
| `--ui-surface` | base | neutral-925 | background/full |
| `--ui-surface-raised` | base | neutral-800 | background/primary/default |
| `--ui-surface-muted` | neutral-100 | neutral-900 | background/secondary/default |
| `--ui-surface-tertiary` | neutral-200 | neutral-800 | background/tertiary/default |
| `--ui-surface-hover` | neutral-100 | neutral-700 / 60% | background/primary/hover |
| `--ui-surface-active` | neutral-200 | neutral-800 | background/primary/active |
| `--ui-surface-disabled` | neutral-100 | neutral-800 | background/primary/disabled |
| `--ui-handle` | neutral-0 | neutral-100 | *(ours)* slider thumbs, switch knobs |
| `--ui-text` | neutral-950 | neutral-50 | text/primary |
| `--ui-text-muted` | neutral-500 | neutral-400 *(deviation)* | text/secondary |
| `--ui-text-subtle` | neutral-400 | neutral-600 | text/tertiary |
| `--ui-text-placeholder` | neutral-400 | neutral-400 | text/placeholder |
| `--ui-text-disabled` | neutral-300 | neutral-800 | text/disabled |
| `--ui-text-on-accent`, `--ui-text-on-danger` | white | white | |
| `--ui-border` | neutral-200 | neutral-800 | separator |
| `--ui-border-strong` | neutral-300 | neutral-700 | border/checkbox/default |
| `--ui-border-hover` | neutral-300 | neutral-500 | border/button/hover |
| `--ui-accent` / `-hover` | accent-600 / 700 | same | *(deviation, see below)* |
| `--ui-focus-ring` | accent-500 | accent-500 | border/focus-ring |
| `--ui-danger` / `-hover` | red-600 / 700 | same | |
| `--ui-danger-text` | red-600 | red-400 | foreground/icon/error |
| `--ui-danger-surface` | red-100 | red-950 / 60% | background/tertiary/error |
| `--ui-success` / `-surface` | lime-800 / lime-200 | lime-500 / lime-950 60% | status/lime |
| `--ui-warning` / `-surface` | yellow-800 / yellow-200 | yellow-500 / yellow-950 60% | status/yellow |

Translucent values use `color-mix(in oklch, <colour> 60%, transparent)`.

## Contrast

Fill/text pairs must meet WCAG AA (4.5:1) in both themes. Measured in the browser:

| Pair | Light | Dark |
| --- | --- | --- |
| text-on-accent / accent | 5.25 | 5.25 |
| text-on-danger / danger | 4.77 | 4.77 |
| text / surface | 19.8 | 17.95 |
| danger-text / surface | 4.77 | 6.49 |
| text-muted / surface | 4.74 | 7.25 |
| text-muted / surface-raised | 4.74 | 5.86 |
| text-muted / surface-muted | **4.35** | 6.94 |

- **Deviation from BoardUI:** BoardUI fills primary buttons from accent-500 with white text (3.76:1). We fill from accent-600.
- **Deviation from BoardUI:** dark `text/secondary` is neutral-400, not 500 (which was 3.95:1 on neutral-925).
- **Known gap:** light muted text on `--ui-surface-muted` (neutral-500 on neutral-100) is 4.35:1. Prefer `--ui-text` for body copy on muted surfaces.

Space, radius, type, motion, shadow and z-index primitives may be used directly by components; they carry no theme.
