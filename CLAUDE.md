# uikit

A personal **reference** UI kit: future projects copy from or link to it, rather than installing it as a versioned library. Later it may expose an API for querying its raw data (tokens, behaviour definitions).

## Architecture

1. **Tokens** (`src/css/tokens/`): pure CSS custom properties. Framework-free, the real core.
   - `primitives.css`: raw scales (`--ui-neutral-500`, `--ui-space-4`). Components never use primitive *colours* directly.
   - `semantic.css`: meaning (`--ui-surface`, `--ui-text-muted`). Components use these + the space/radius/type scales and the motion presets.
2. **Components** (`src/components/Ui<Name>.vue`): thin wrappers over UI SDK's ready-made headless components (`@ui-sdk/vue/<name>`). They add only styling hooks: `class="ui-<name>"` plus `data-variant` / `data-size`. Props, attrs and `@click` fall through; slots (default and `#render`) are forwarded. **No `<style>` blocks.**
3. **Behaviours** (`src/behaviours/`): only for interactions UI SDK has no component for, built with `definePrimitive` from `@ui-sdk/core` and rendered with `createParts` from `@ui-sdk/vue/primitive`. Check `node_modules/@ui-sdk/vue/docs/components/` first. UI SDK already ships ~60 components.
4. **Component CSS** (`src/css/components/<name>.css`): vanilla CSS per component, imported in `src/css/index.css`.

## Conventions

- Custom properties are prefixed `--ui-`, classes `ui-`. Component-local knobs are `--ui-<name>-*` set on the root class, with variants only reassigning those knobs.
- Layer order is declared once in `src/css/index.css`: `ui-sdk, uikit.tokens, uikit.base, uikit.components`. `ui-sdk` **must** be first: UI SDK injects runtime CSS into it.
- Style state via UI SDK's attributes (`[data-pending]`, `[data-disabled]`, `[data-state]`, `[data-starting-style]`/`[data-ending-style]` for popup transitions); each component's attributes are listed in its UI SDK doc. Use `[data-show="idle|pending"]` for pending content swaps.
- Theming: colour tokens use `light-dark()`; the theme is switched by `color-scheme` via `[data-theme]`. Light is the default and the OS preference is deliberately ignored; dark is opt-in with `[data-theme="dark"]`, on the root or any subtree (e.g. `UiSidebar theme="dark"`); `--ui-scheme` names the nearest `[data-theme]`'s theme. Subtree themes need native `light-dark()`: keep `build.cssTarget` at Chrome 123 / Firefox 120 / Safari 17.5 or later, or Lightning CSS polyfills it at `:root`. Never write a separate dark-mode block of overrides.
- Colour stops have **one job in both themes** (50 page bg … 600 solid … 950 text; table in `docs/tokens.md`). `src/css/tokens/palette.css`, `scales.css`, `motion.css`, `src/css/base/typography.css` and `src/tokens/tokens.json` are **generated**: edit `scripts/tokens.config.mjs` and run `pnpm tokens`, never hand-edit them. Semantic roles map to ONE stop; use `light-dark()` in `semantic.css` only for elevation, handles and danger text. Hues and neutrals have separate dark lightness curves (solids vs text roles).
- Run `pnpm check:contrast` after any token change (it parses `semantic.css`, so keep declarations to `var()` or `light-dark(var(), var())`).
- Neutrals are tintable: every `--ui-neutral-*` and `--ui-base` derive their hue from `--ui-tint`, with chroma `--ui-tint-chroma × a per-stop weight` (default 0, pure grey). Keep new neutral stops in that relative-colour form with a weight. `--ui-neutral-0`/`--ui-white` and `--ui-neutral-1000`/`--ui-black` are always pure; light surfaces use `--ui-base`.
- Type: 13 BoardUI-style styles × 4 weights, generated (`--ui-type-{style}-{weight}` + `--ui-tracking-{style}`, classes `.ui-text-{style}-{weight}`); colour is always separate. Sizes are modular (14 × 1.2^step, styles on half/quarter steps). Typeface is a third axis: `.ui-font-{sans,serif,mono}` (Geist Sans/Serif/Mono) on an element or ancestor, each with its own tracking scale + offset; the classes expand metrics (not the `--ui-type-*` shorthand) so they can follow it. `--ui-text-*` is reserved for text *colours*; type sizes are `--ui-font-size-*`. Component sizes map sm → caption-1, md → body, lg → headline.
- Motion: built like type. Primitives `--ui-duration-*` and `--ui-ease-*` (out, in-out, drawer, standard = `ease`, linear, springs `spring`, `spring-smooth`, `spring-bouncy` as generated `linear()` that rest at 100%, so they take any duration), then one preset per job: `--ui-motion-{hover,press,toggle,tooltip,popover,dialog,drawer,expand,move,reveal,morph,spin,pulse,shimmer}` = `<duration> <easing>`, with `-duration`/`-ease` longhands, `-exit` on `[data-ending-style]` and `-stagger` where they apply. Components time every transition with a preset, never a raw duration or curve. Rules (Emil Kowalski's): ease-out for enter and exit (never ease-in), exits quicker, UI under 300ms, staggers 30-80ms. Table in `docs/tokens.md`.
- Spacing and radius: components use the roles (`--ui-gap-*`, `--ui-inset-*`, `--ui-radius-control/card/…`).
- Variants, sizes and previewable states are declared once in `src/components/<name>.meta.ts` (`defineMeta`); the Vue wrapper types its props from it.
- Chips and status dots (`chip.css`) are the one place components name hues directly: each colour variant maps a hue's 100 / 800 / 500 to `--ui-badge-tint/-ink/-solid`; their pairs are in the contrast check.
- Shared component CSS: `field.css` (`.ui-field` label/description/error, `.ui-field-row`, `.ui-field-text`; every form control wraps its Field in `.ui-field` with `data-size`), `control.css` (`.ui-control`: input + select trigger; composite frames like input (`InputGroup`), combobox and number input put a bare `.ui-control-input` plus icons/`.ui-control-button`s inside one `.ui-control`; an edge button tightens that side's padding), `choice.css` (checkbox + radio box), `segments.css` (shared core of segmented control + tabs: `.ui-segments`/`.ui-segment`/`.ui-segment-indicator`; each component maps its UI SDK indicator vars onto `--ui-segment-indicator-*`; change both together there), `color-picker.css` (Figma-style picker on UI SDK's ColorPicker; its RGB/HSL fields are a second ColorPicker bound to the same value because channel inputs only edit their own space; presets are `.ui-inkwell`), `popup.css` (shared layer for popover, select menu, combobox list, token-input suggestions and the command list: `.ui-popup*` classes + `--ui-popup-*` tokens; change popups together there; caret-anchored lists set `--ui-popup-min-width`), `icon.css`. List options use `options.ts` (`ListOption`, `normalizeOptions`): `{ value, label, disabled?, icon?, description?, shortcut?, keywords? }`, plus `{ type: "separator" }` and `{ type: "group", label?, items }` segments (`toSegments()`); items render through `PopupItemContent.vue` (icon → label → description → shortcut → check) with the list's own UI SDK parts (optional `shortcut` part, e.g. CommandShortcut; `labelledText` lets CommandItemText write marked matches). Navigation targets (sidebar, site header, off-canvas links) render through `LinkOrButton.vue` (`<a>` with `href`, else a button; `aria-current`); header and menu links are `NavLink`s (`navigation.ts`). Buttons and links share icon props (`iconLabelProps`: `icon` icon-only with a visually hidden label, `iconStart`, `iconEnd`) rendered by `IconLabel.vue`. Icons: `src/components/icons.ts` + `UiIcon` (Solar Linear, CC BY 4.0: 24px grid markup, stroke `--ui-icon-stroke`; sized by the roles `--ui-icon-size-text` (1.25em, default) and `--ui-icon-size-compact` (1em), never fixed rems) is the single source of every icon, shared by components and the playground; never inline an `<svg>` icon. The playground's Icons page lists them all (`docs/components/icon.md`). Animated drawings are the exception, each one SVG animated by CSS on its own shapes: `UiLoader` (`loader.css`) and `UiMenuToggle` (`menu-toggle.css`, an icon-only `.ui-button` with `aria-expanded`), both on the Icons page. Every menu trigger uses the menu toggle's drawing (`MenuToggleIcon.vue`, e.g. the off-canvas trigger), and every busy state uses `UiLoader` (the pending button uses the arc).
- Nested radius: a rounded surface near a container's corner gets **inner = outer − gap** (padding + border); a frame around content gets outer = inner + gap. Each container writes the formula once from its own radius/inset knobs (`--ui-<name>-nested-radius`, `--ui-button-radius` for buttons it holds); table of pairs in `docs/tokens.md`. Never put a fixed radius on a corner-hugging child.
- Control heights are `--ui-control-height-{sm,md,lg}` (28/36/44px); buttons, inputs and select triggers use them.
- Solid controls get depth from `--ui-shadow-control*` (lit from above) and a rim of `color-mix(in oklab, <fill>, var(--ui-shade) 15%)` with `background-clip: padding-box`; press = `translate: 0 1px` + pressed shadow. Reuse these for new solid controls.
- No `!important` except the reduced-motion reset and the UI SDK SSR `hidden` rule.
- No CSS preprocessors, utility frameworks, CSS-in-JS or CSS Modules.

## Dependencies

- pnpm only. The global 15-day `minimum-release-age` applies, **except** `@ui-sdk/core` and `@ui-sdk/vue` (excluded in `pnpm-workspace.yaml`; UI SDK is in rapid beta, first published 2026-11-12). Remove the exclusion once it's stable.
- CodeMirror is used for static highlighting only (`src/components/code.ts`): `@codemirror/lang-{javascript,css,html,json}` parsers + `@lezer/highlight` (a direct dependency because we import it). No editor (`codemirror`) is installed.
- `autoInstallPeers: false` (pnpm-workspace.yaml): `geist` declares `next` as a peer; we only want its font files.
- UI SDK APIs change between betas. Its docs ship inside the package: `node_modules/@ui-sdk/vue/docs/`. Read the relevant component doc before wrapping it.
- `vue-tsc` and `@types/node` are not installed: `tsc` checks `.ts` only (`.vue` via a shim in `env.d.ts`), and `vite.config.ts` is excluded from `tsc`.

## Scripts

- `pnpm dev`: playground (Vite, root `playground/`). The user usually has it running already; ask before starting it.
- `pnpm build`: builds the playground to `dist/playground` (a smoke test; the kit itself is consumed as source).
- `pnpm fonts`: copy Geist woff2 files + licence from the `geist` dev dependency into `src/fonts/geist/` (it blocks deep imports). Restart the dev server after adding font files; Vite caches the filesystem.
- `pnpm tokens`: regenerate palette.css, scales.css and tokens.json from `scripts/tokens.config.mjs`.
- `pnpm check:contrast`: WCAG check of semantic pairs, both themes (the project's automated test).
- `pnpm typecheck`, `pnpm lint` (oxlint), `pnpm format` (oxfmt).
- `@uikit/*` aliases `src/*` in the playground.

## Playground

`playground/` is a Figma-like pan/zoom canvas (`@panzoom/panzoom`, dev dependency) showing tokens and components in light/dark. See `docs/playground.md`.

- The canvas has pages (`playground/pages.ts`): **Foundations** (token primitives), **Inputs** (controls that enter or pick values), **Blocks** (display pieces and composites: chips, avatars, progress, tables, accordion, code, popups, morph menu), **Layouts** (page-level presets: app shell, site header, off-canvas menu, on shared sample pages `SampleApp.vue` / `SampleSite.vue`) and **Icons** (every icon in the registry). The page list is vertical, top-left. Each page lists its sections at fixed world coordinates; content lives in `playground/sections/<Name>Section.vue`. Each page keeps its own camera; the current page is in the URL hash. Sections are laid out in rows, 80px column / 96px row gaps measured at each section's largest state.
- Component metas may set `label` (playground preview label, e.g. "Verification code") and `labelled: false` (previews get it as `aria-label` instead of a visible label slot). Components that share a look can share a meta and one section with a picker (see `SegmentsSection.vue`).
- Component sections are `componentSection(title, Ui<Name>, <name>Meta, x, y)` in `pages.ts` (renders `VariantGrid` with a state picker); no per-component section files. Variant grids are generated from `src/components/<name>.meta.ts` by `VariantGrid.vue`; adding a variant to the meta (plus its CSS rule) makes it appear.
- Preview states (default, pending, disabled, …) are `StatePreset`s in the meta's `states`; the section header picker applies one to every component in the section. Don't hand-build per-state demo rows.
- Anything inside `.canvas-no-pan` never starts a drag-pan (section bodies, toolbar). Inside `.canvas-scroll` the wheel scrolls content until it hits its end, then pans.
- Overlays (toolbar) must live outside `.canvas-stage`; the stage's scroll is forced to 0 (focus would otherwise scroll it and shift everything inside).
- Panzoom applies its start transform in a `setTimeout` after construction: pass initial position via `startScale/startX/startY`, never call `pan()` straight after creating it.
- Token sections (palette, typography, spacing, radius) read `src/tokens/tokens.json`; semantic spacing/radius role values are measured from the rendered CSS (`useMeasuredTokens`), never re-typed.
- Playground CSS (`playground.css`) is not part of the kit. Playground controls that a kit component covers use that component (e.g. the tint editor uses UiSelect, UiSlider, UiCodeBlock); `OptionSelect` is only the section-header picker.

## Docs

Developer reference lives in `docs/`; per-component notes in `docs/components/<name>.md`. Update them when a token, component or convention changes.
