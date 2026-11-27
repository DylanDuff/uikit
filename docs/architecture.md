# Architecture

## Layers

| Layer | Location | Depends on | Purpose |
| --- | --- | --- | --- |
| Primitive tokens | `src/css/tokens/primitives.css` (+ generated `palette.css`, `scales.css`, `motion.css`) | none | Raw scales: colour, space, radius, type, motion (durations, easings, presets), elevation, z-index |
| Semantic tokens | `src/css/tokens/semantic.css` | primitives | Meaningful names and theming |
| Base | `src/css/base/reset.css` | semantic | Reset and document defaults |
| Components | `src/components/Ui*.vue` | `@ui-sdk/vue/*` | Wrap UI SDK components and add styling hooks. No styles |
| Custom behaviours | `src/behaviours/*.ts` | `@ui-sdk/core` | Only when UI SDK has no component for the interaction |
| Component CSS | `src/css/components/*.css` | semantic tokens | Visual styling per component |

The CSS (tokens + base + component CSS) works without Vue. UI SDK renders the same parts and attributes in its React, Svelte, Solid and Web Components adapters, so a non-Vue project can reuse the component CSS by adding the `ui-<name>` class to UI SDK's component.

## Wrapping a UI SDK component

UI SDK ships headless components with behaviour, ARIA and state attributes (`data-slot`, `data-pending`, `data-disabled`, `data-state`, …). A kit component:

- renders the UI SDK component with `class="ui-<name>"` and any `data-variant` / `data-size` props
- lets every other prop, attribute and listener fall through
- forwards the default slot and the `#render` slot (for rendering as a different element, e.g. a link)

See `src/components/UiButton.vue` for the pattern.

## Cascade layers

`src/css/index.css` declares:

```css
@layer ui-sdk, uikit.tokens, uikit.base, uikit.components;
```

`ui-sdk` comes first because UI SDK injects behavioural CSS (hiding closed popups, removing native popover chrome) into that layer at runtime. Consuming apps can override anything with unlayered CSS, or with their own layer declared after these.

`index.css` also includes UI SDK's recommended rule that hides `[data-slot][hidden]` content in server-rendered HTML until hydration.

## Theming

Three themes (appearances): **light**, **dark** and **glass**. One mechanism selects them all, `[data-theme]`:

- default: `light` (the OS preference is deliberately ignored)
- `[data-theme="dark"]` or `[data-theme="glass"]` on any element switches that subtree; `[data-theme="light"]` switches back
- every component takes a `theme` prop (`themeProps` in `src/components/theme.ts`) that sets `data-theme` on its root, so any component can load a different token set from the rest of the interface: `UiSidebar theme="dark"` on a light page, `UiPopover theme="glass"` anywhere. Parts a component renders outside its own subtree (the off-canvas drawer, which teleports) carry the attribute too. Leaf drawings that only paint `currentColor` (`UiIcon`, `UiLoader`, `UiNumber`) have no prop; any element can still take the attribute
- colour tokens are written once with `light-dark()`, so light and dark are just `color-scheme`. Glass is a material on the light scheme: it overrides the surface, border, muted text and elevation roles with translucent values and turns on `--ui-backdrop` (see [tokens: Themes](tokens.md#themes-light-dark-and-glass))
- the semantic roles and elevation are declared on `:root` and again on every `[data-theme]` boundary, so a subtree pinned back to light or dark resets anything a glass ancestor overrode
- `--ui-scheme` names the colour scheme of the nearest `[data-theme]` (or `:root`; glass is `light`). A part whose ancestor switched `color-scheme` some other way returns to the page's scheme with `color-scheme: var(--ui-scheme)` (the inset app shell's page card does this)

Subtree themes need **native** `light-dark()`. A build that targets browsers without it (before Chrome/Edge 123, Firefox 120, Safari 17.5) makes Lightning CSS (Vite's CSS minifier) polyfill it with variables that resolve where each token is declared, at `:root`, so every subtree follows the page's theme. Keep the CSS target at or above those versions (`build.cssTarget` in `vite.config.ts`).

## Adding a component

1. Read `node_modules/@ui-sdk/vue/docs/components/<name>.md`, especially its Data Attributes section.
2. Declare variants, sizes and previewable states in `src/components/<name>.meta.ts` with `defineMeta`, then create `src/components/Ui<Name>.vue` that wraps the UI SDK component and types its props from the meta (see above). Only write a `definePrimitive` behaviour in `src/behaviours/` if UI SDK has nothing suitable.
3. Style it in `src/css/components/<name>.css` with semantic tokens and local `--ui-<name>-*` knobs; import it in `src/css/index.css` with `layer(uikit.components)`.
4. Add `componentSection("Name", UiName, nameMeta, x, y)` to the Components page in `playground/pages.ts`.

Form controls wrap their UI SDK `Field` (or `FieldSet`) in `.ui-field` with `data-size`, and reuse the shared styles: `field.css` for label, description and error; `control.css` for text-like controls; `choice.css` for checkbox and radio. Icons come from `UiIcon`.
5. Document variants, knobs and state attributes in `docs/components/<name>.md`.
