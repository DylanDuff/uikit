# uikit

Personal reference UI kit. The core is a set of **vanilla CSS tokens** plus headless **behaviours** from [Vercel UI SDK](https://ui-sdk.dev/docs), rendered as **Vue** components that carry no styles of their own.

```
src/
  css/
    index.css          entry: layer order + imports
    tokens/            palette.css (generated), primitives.css, semantic.css
    base/              reset.css
    components/        one .css file per component
  components/          Ui*.vue: wrappers over UI SDK components, unstyled
  behaviours/          custom definePrimitive() behaviours (only where UI SDK has none)
scripts/               palette generator + contrast check (no deps)
playground/            pan/zoom canvas previewing tokens and components
docs/                  developer reference
```

## Develop

```bash
pnpm install
pnpm dev        # playground
pnpm typecheck
pnpm build      # smoke-test build of the playground
pnpm palette    # regenerate colour stops from scripts/palette.config.mjs
pnpm check:contrast  # WCAG check of colour pairs in both themes
```

## Use in a project

```bash
pnpm add github:DylanDuff/uikit
```

```css
@import "uikit/css";
```

## Documentation

- [Architecture](docs/architecture.md): layers, wrapping UI SDK components, cascade layers, theming, adding a component
- [Tokens](docs/tokens.md): token reference
- [Playground](docs/playground.md): canvas controls and adding sections
- Components: [Button](docs/components/button.md), [Slider](docs/components/slider.md), [Switch](docs/components/switch.md)
