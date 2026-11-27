# Browser frame

`src/components/UiBrowserFrame.vue` draws a browser window around content, for showing pages in docs and marketing. A Safari-style toolbar sits over the page in the default slot. It has traffic lights, back / forward in a capsule, a centred address capsule (list icon, the host, reload) and a capsule of share / new tab / tabs. CSS: `src/css/components/browser.css`. Playground: Blocks → Browser frame.

```vue
<UiBrowserFrame url="https://acme.com/projects/website?tab=overview" title="Acme project page">
  <ProjectPage />
</UiBrowserFrame>

<UiBrowserFrame url="http://localhost:5174/" minimal>
  <UiCodeBlock :code="snippet" language="vue" />
</UiBrowserFrame>
```

| Prop | Values | Default |
| --- | --- | --- |
| `url` | the address; the bar shows its host (`https://app.acme.com/projects` shows as app.acme.com). A non-URL string shows as is | `"https://example.com"` |
| `title` | the figure's accessible name | the `url` |
| `minimal` | only the traffic lights and the address capsule | `false` |

**It's a picture, not a browser:**
- The toolbar is `aria-hidden` and nothing in it is interactive.
- The frame is a `<figure>` named by `title`.
- The page area scrolls if its content is taller than the frame.
- Size the frame from outside (`inline-size`, and `block-size` if it should crop).

**Look:**
- **Window:** a bordered panel (`--ui-radius-panel`, `--ui-shadow-frame`) on `--ui-surface`.
- **Toolbar:** on the raised surface with a hairline under it. It's a three-column grid (start | address | end), so the address stays centred.
- **Capsules:** bordered pills (`--ui-radius-pill`, `--ui-shadow-resting`). Back and forward have a hairline divider, with forward dimmed; the list and reload icons are subtle too. The host is centred in text colour.
- **Traffic lights:** 12px dots in red-500, yellow-400 and lime-500. They're the one place this component names hues, because they picture a real window. They follow the theme's stops, so they're a little deeper in dark.

**Hooks:** `.ui-browser` (`[data-minimal]`), `.ui-browser-toolbar`, `.ui-browser-start`, `.ui-browser-end`, `.ui-browser-lights`, `.ui-browser-light` (`[data-light="close|minimize|zoom"]`), `.ui-browser-capsule`, `.ui-browser-nav`, `.ui-browser-divider`, `.ui-browser-address`, `.ui-browser-host`, `.ui-browser-actions`, `.ui-browser-dim` and `.ui-browser-page`. Knobs: `--ui-browser-toolbar-height`, `--ui-browser-capsule-height`, `--ui-browser-address-width` and `--ui-browser-page-bg`.
