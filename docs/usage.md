# Using the kit in a project

The kit is consumed as source: Vue single-file components, TypeScript and plain CSS, compiled by the app's own Vite build. There is no library build and nothing is published to npm.

## Install

```bash
pnpm add github:DylanDuff/uikit#v0.1.0
```

Pin a tag (or a commit) rather than the default branch, so a merge to `main` doesn't change the app on its next install. Bump the tag to upgrade.

`vue`, `@ui-sdk/core` and `@ui-sdk/vue` are peer dependencies. pnpm installs missing peers by default; if the app sets `autoInstallPeers: false`, add them yourself. UI SDK is pinned to an exact beta because its APIs change between betas: the app must use the same version. If the app enforces a pnpm `minimum-release-age`, exclude `@ui-sdk/core` and `@ui-sdk/vue` the way this repo does in `pnpm-workspace.yaml`.

Some components need libraries that are optional peers, so a project that doesn't use them never installs them:

| Components | Install |
| --- | --- |
| `UiEditor` | `@tiptap/core @tiptap/pm @tiptap/starter-kit @tiptap/vue-3` |
| `UiLineChart`, `UiAreaChart`, `UiBarChart`, `UiDonutChart`, `UiSparkline`, `UiHeatmap` | `@unovis/ts @unovis/vue` |
| `UiCodeBlock` | `@codemirror/lang-css @codemirror/lang-html @codemirror/lang-javascript @codemirror/lang-json @lezer/highlight` |

Use the versions in this repo's `peerDependencies`.

## Set up

The app needs Vite with `@vitejs/plugin-vue`. Nothing else is required in `vite.config.ts`, but keep the CSS target at or above native `light-dark()`, or themes pinned on a subtree stop working (see [Architecture: Theming](architecture.md#theming)):

```ts
export default defineConfig({
  plugins: [vue()],
  build: { cssTarget: ["chrome123", "edge123", "firefox120", "safari17.5"] },
})
```

Import the core stylesheet once, in the app entry, before anything else renders:

```ts
// main.ts
import "uikit/css/core"
import { createApp } from "vue"
import App from "./App.vue"
```

Then import components by file. Each one brings its own CSS:

```vue
<script setup lang="ts">
import UiButton from "uikit/components/UiButton.vue"
</script>

<template>
  <UiButton icon-start="search">Search</UiButton>
</template>
```

An app with only a button ships core (tokens, fonts, reset, typography) plus the button, icon and loader styles: about 67 KB of minified CSS (9.5 KB gzipped), against 254 KB for every component. To load every component stylesheet up front instead, import `uikit/css` in place of `uikit/css/core`.

## Entry points

| Import | What it is |
| --- | --- |
| `uikit/css/core` | layer order, tokens, fonts, base styles |
| `uikit/css` | core plus every component stylesheet |
| `uikit/css/*` | any file under `src/css/`, e.g. `uikit/css/components/button.css` |
| `uikit/components/*` | components and their helpers, e.g. `uikit/components/UiButton.vue`, `uikit/components/toast` |
| `uikit/behaviours/*` | custom `definePrimitive` behaviours |
| `uikit/tokens.json` | generated token data |

Import components from their own files; there is no barrel, so unused components (and their CSS) never enter the bundle.

## Overriding styles

Kit styles live in cascade layers (`ui-sdk, uikit.tokens, uikit.base, uikit.components`), so any unlayered CSS in the app wins over them, whatever its specificity. Prefer setting a component's `--ui-<name>-*` knobs or the semantic tokens over overriding properties.

## Non-Vue projects

The CSS works without Vue: import `uikit/css/core` and the component stylesheets you need, then add the `ui-<name>` classes to UI SDK's components in its other adapters (see [Architecture](architecture.md)).

## Types

There are no `.d.ts` files. Components are typed from their source: an app that runs `vue-tsc` checks props against it. With plain `tsc`, add the usual `*.vue` module shim.
