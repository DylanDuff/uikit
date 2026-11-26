# uikit

Personal reference UI kit. The core is a set of **vanilla CSS tokens** plus headless **behaviours** from [Vercel UI SDK](https://ui-sdk.dev/docs), rendered as **Vue** components that carry no styles of their own.

```
src/
  css/
    index.css          entry: layer order + imports
    tokens/            primitives.css, semantic.css
    base/              reset.css
    components/        one .css file per component
  behaviours/          UI SDK definePrimitive() definitions
  components/          Vue SFCs (createParts), unstyled
docs/                  developer reference
```

## Use

```bash
pnpm add github:DylanDuff/uikit
```

```css
@import "uikit/css";
```

## Documentation

- [Architecture](docs/architecture.md): layers, cascade layers, theming, adding a component
- [Tokens](docs/tokens.md): token reference
