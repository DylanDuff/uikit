# Architecture

## Layers

| Layer | Location | Depends on | Purpose |
| --- | --- | --- | --- |
| Primitive tokens | `src/css/tokens/primitives.css` | none | Raw scales: colour, space, radius, type, motion, elevation, z-index |
| Semantic tokens | `src/css/tokens/semantic.css` | primitives | Meaningful names and theming |
| Base | `src/css/base/reset.css` | semantic | Reset and document defaults |
| Behaviours | `src/behaviours/*.ts` | `@ui-sdk/core` | Headless primitives: state, a11y, interaction |
| Components | `src/components/*.vue` | behaviours, `@ui-sdk/vue` | Markup with stable class + data hooks, no styles |
| Component CSS | `src/css/components/*.css` | semantic tokens | Visual styling per component |

The CSS (tokens + base + component CSS) works without Vue. A non-Vue project can use the tokens alone, or pair the component CSS with UI SDK's React/Svelte/Web Components adapters, since the part structure is identical across adapters.

## Cascade layers

`src/css/index.css` declares:

```css
@layer uikit.tokens, uikit.base, uikit.components;
```

Consuming apps can override anything with unlayered CSS, or by declaring their own layer after `uikit`.

## Theming

Colour tokens are written once with `light-dark()`. The active theme is set by `color-scheme`:

- default: `light dark` (follows OS)
- `[data-theme="light"]` / `[data-theme="dark"]` on any ancestor forces one

## Adding a component

1. Define the behaviour in `src/behaviours/<name>.ts` with `definePrimitive`.
2. Render it in `src/components/<Name>.vue` with `createParts`; add `ui-<name>` classes to parts.
3. Style it in `src/css/components/<name>.css` inside `@layer uikit.components`, using semantic tokens only. Target state through UI SDK's data/ARIA attributes.
4. Import the CSS from `src/css/index.css`.
5. Document notable props, parts and local custom properties in `docs/components/<name>.md`.
