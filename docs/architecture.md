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

`src/css/layers.css` declares the order, and nothing else:

```css
@layer ui-sdk, uikit.tokens, uikit.base, uikit.components;
```

`ui-sdk` comes first because UI SDK injects behavioural CSS (hiding closed popups, removing native popover chrome) into that layer at runtime. Consuming apps can override anything with unlayered CSS, or with their own layer declared after these.

`core.css` imports it first, and every `Ui*.vue` imports it before its own stylesheet, so the order is declared before any layered rule whichever file a bundle loads first (a layer that appears before its declaration would otherwise jump ahead of `ui-sdk`).

`core.css` imports `@ui-sdk/core/layer.css` first: UI SDK's own rules for server-rendered HTML before hydration (closed `[data-slot][hidden]` content stays hidden, native form inputs stay hidden under a strict CSP), in the `ui-sdk` layer. It declares only that layer, so `layers.css` still sets the full order.

## CSS entry points

| File | Contents |
| --- | --- |
| `src/css/core.css` | layer order, tokens, fonts, reset, typography. No component styles |
| `src/css/components/<name>.css` | one component; wraps itself in `@layer uikit.components` |
| `src/css/index.css` | core plus every component stylesheet |

Each `Ui*.vue` (and each internal part, e.g. `ButtonContent.vue`) imports `layers.css` and the stylesheets for the classes in its own template, so an app that imports `core.css` once gets only the component CSS for the components it renders. Shared sheets are imported by every component that uses their classes (`field.css`, `control.css`, `popup.css`, `scrollbar.css`, …); bundlers load each file once. See [Using the kit in a project](usage.md).

Within `uikit.components`, the load order of component files now depends on which components a page imports, and in which order. So **a rule that overrides another component's rule must win on specificity, never on file order**: write `.ui-control.ui-color-picker-trigger`, not `.ui-color-picker-trigger`, to beat `.ui-control`. `index.css` lists the files in the order the playground used before per-component loading, and the kit was checked to render identically in that order, its reverse and alphabetical order.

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
3. Style it in `src/css/components/<name>.css` with semantic tokens and local `--ui-<name>-*` knobs, inside `@layer uikit.components { … }`. Add it to `src/css/index.css` (no `layer()`: the file layers itself), and import `../css/layers.css` plus the stylesheets for every kit class in its template from the `.vue` file. Overrides of other components' rules win on specificity (see Cascade layers).
4. Add `componentSection("Name", UiName, nameMeta, x, y)` to the Components page in `playground/pages.ts`.

Form controls wrap their UI SDK `Field` (or `FieldSet`) in `.ui-field` with `data-size`, and reuse the shared styles: `field.css` for label, description and error; `control.css` for text-like controls; `choice.css` for checkbox and radio. Icons come from `UiIcon`.
5. Document variants, knobs and state attributes in `docs/components/<name>.md`.
