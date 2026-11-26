# uikit

A personal **reference** UI kit: future projects copy from or link to it, rather than installing it as a versioned library. Later it may expose an API for querying its raw data (tokens, behaviour definitions).

## Architecture

Three layers, deliberately decoupled:

1. **Tokens** (`src/css/tokens/`): pure CSS custom properties. Framework-free, the real core.
   - `primitives.css`: raw scales (`--ui-neutral-500`, `--ui-space-4`). Components never use these directly.
   - `semantic.css`: meaning (`--ui-surface`, `--ui-text-muted`). Components use only these + spacing/radius/type/motion scales.
2. **Behaviours** (`src/behaviours/`): headless primitives built with `definePrimitive` from `@ui-sdk/core` (Vercel UI SDK). Focus, keyboard, selection, dismissal, popups and ARIA live here. No styling.
3. **Components** (`src/components/`): Vue SFCs that render behaviours via `createParts` from `@ui-sdk/vue/primitive`. **No `<style>` blocks.** Markup carries stable hooks (`class="ui-button"`, `data-*` state attributes) that the CSS targets.
4. **Component CSS** (`src/css/components/<name>.css`): vanilla CSS per component, matching the component name.

## Conventions

- All custom properties are prefixed `--ui-`; all classes are prefixed `ui-`.
- Component CSS goes in `@layer uikit.components`; layer order is declared once in `src/css/index.css` (`uikit.tokens, uikit.base, uikit.components`). Never use `!important` outside the reduced-motion reset.
- Style state via the data/ARIA attributes UI SDK emits (`[data-state="open"]`, `[aria-selected="true"]`), not extra classes.
- Theming: colour tokens use `light-dark()`; theme is switched by `color-scheme`, via `[data-theme]`. Never write a separate dark-mode block of token overrides.
- Component-level knobs are local custom properties with fallbacks to semantic tokens, e.g. `--ui-button-bg: var(--ui-accent)`.
- No CSS preprocessors, no utility frameworks, no CSS-in-JS.

## Dependencies

- pnpm only. The global 15-day `minimum-release-age` applies, **except** `@ui-sdk/core` and `@ui-sdk/vue`, which are excluded in `pnpm-workspace.yaml` because UI SDK is in rapid beta (first published 2026-11-12). Remove the exclusion once it's stable.
- UI SDK APIs may change between betas; check https://ui-sdk.dev/docs before writing behaviours.

## Tooling

- Lint: `pnpm lint` (oxlint). Format: `pnpm format` (oxfmt).
- Distributed as a private GitHub repo; consumers use a git dependency.

## Docs

Developer reference lives in `docs/`. Update it when a token, behaviour or component convention changes.
