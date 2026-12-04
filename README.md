# uikit

Personal reference UI kit. The core is a set of **vanilla CSS tokens** plus headless **behaviours** from [Vercel UI SDK](https://ui-sdk.dev/docs), rendered as **Vue** components that carry no styles of their own.

```
src/
  tokens/tokens.json   generated token data (palette, type, space, radius, motion)
  fonts/geist/         self-hosted Geist Sans, Serif, Mono (OFL)
  css/
    layers.css         layer order (imported by core and every component)
    core.css           entry: layer order, tokens, fonts, base
    index.css          entry: core + every component stylesheet
    tokens/            palette.css + scales.css + motion.css (generated), primitives.css, semantic.css
    base/              reset.css, typography.css (generated .ui-text-{style}-{weight})
    components/        one .css file per component
  components/          Ui*.vue: wrappers over UI SDK components; no <style>, each imports its own stylesheet
  behaviours/          custom definePrimitive() behaviours (only where UI SDK has none)
scripts/               token generator + contrast check (no deps)
playground/            pan/zoom canvas previewing tokens and components
docs/                  developer reference
```

## Develop

```bash
pnpm install
pnpm dev        # playground
pnpm typecheck
pnpm build      # smoke-test build of the playground
pnpm tokens     # regenerate palette, type, space, radius and motion from scripts/tokens.config.mjs
pnpm fonts      # copy Geist Sans/Serif/Mono from the geist package into src/fonts
pnpm perf       # after build: pan/zoom every playground page, fail on restyle/repaint/layer regressions
pnpm check:contrast  # WCAG check of colour pairs in all three themes (light, dark, glass)
```

## Use in a project

```bash
pnpm add github:DylanDuff/uikit#v0.1.0
```

```ts
// main.ts: tokens, fonts and base styles, once
import "uikit/css/core"
```

```vue
<script setup lang="ts">
// each component brings only its own CSS
import UiButton from "uikit/components/UiButton.vue"
</script>
```

Peer dependencies, optional peers (editor, charts, code highlighting), Vite setup and every entry point: [Using the kit in a project](docs/usage.md).

## Documentation

- [Using the kit in a project](docs/usage.md): install, peers, CSS entry points, overriding styles
- [Architecture](docs/architecture.md): layers, wrapping UI SDK components, cascade layers, CSS entry points, theming, adding a component
- [Tokens](docs/tokens.md): token reference (colour, type, spacing, radius, [motion](docs/tokens.md#motion))
- [Playground](docs/playground.md): canvas controls and adding sections
- [Touch and mobile](docs/touch.md): tap highlight, double-tap zoom, iOS focus-zoom floor for inputs
- Components: [Accordion](docs/components/accordion.md), [Avatar and avatar stack](docs/components/avatar.md), [App shell](docs/components/app-shell.md), [Breadcrumb](docs/components/breadcrumb.md), [Browser frame](docs/components/browser-frame.md), [Button](docs/components/button.md), [Calendar](docs/components/calendar.md), [Carousel](docs/components/carousel.md), [Charts (line, area, bar, donut, sparkline, heatmap)](docs/components/chart.md), [Checkbox](docs/components/checkbox.md), [Command and command palette](docs/components/command.md), [Date wheel](docs/components/date-wheel.md), [Dialog and bottom sheet](docs/components/dialog.md), [Chip and status dot](docs/components/chip.md), [Code block](docs/components/code-block.md), [Colour picker](docs/components/color-picker.md), [Icon](docs/components/icon.md), [Inkwell](docs/components/inkwell.md), [Input](docs/components/input.md), [Link](docs/components/link.md), [Loader](docs/components/loader.md), [Menu toggle](docs/components/menu-toggle.md), [Morph menu](docs/components/morph-menu.md), [Number (animated digits)](docs/components/number.md), [Number input](docs/components/number-input.md), [Off-canvas menu](docs/components/off-canvas.md), [OTP input](docs/components/otp-input.md), [Progress and meter](docs/components/progress.md), [Prose (long-form rich text)](docs/components/prose.md), [Radio group](docs/components/radio.md), [Rich text editor](docs/components/editor.md), [Scrollbar](docs/components/scrollbar.md), [Segmented control and tabs](docs/components/segments.md), [Sidebar](docs/components/sidebar.md), [Site header](docs/components/site-header.md), [Select](docs/components/select.md), [Combobox, Popover and the shared popup layer](docs/components/popups.md), [Slider](docs/components/slider.md), [Slider input](docs/components/slider-input.md), [Switch](docs/components/switch.md), [Table](docs/components/table.md), [Table of contents](docs/components/table-of-contents.md), [Textarea](docs/components/textarea.md), [Toast](docs/components/toast.md), [Token input](docs/components/token-input.md), [Tooltip](docs/components/tooltip.md)

## Licence

[MIT](LICENSE). Bundled assets keep their own licences: Geist fonts (SIL OFL 1.1, `src/fonts/geist/LICENSE.txt`) and Solar icons (CC BY 4.0, see [Icon](docs/components/icon.md)).
