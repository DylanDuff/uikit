# Browser frame

`src/components/UiBrowserFrame.vue` draws a browser window around content, for showing pages in docs and marketing. A toolbar has traffic lights, back / forward / reload and a centred address bar, over the page in the default slot. CSS: `src/css/components/browser.css`. Playground: Blocks → Browser frame.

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
| `url` | the address shown. It's parsed: a lock for `https:`, the host in text colour, and path, query and hash muted. A non-URL string shows as is | `"https://example.com"` |
| `title` | the figure's accessible name | the `url` |
| `minimal` | hide back / forward / reload, leaving the lights and the address | `false` |

**It's a picture, not a browser:**
- The toolbar is `aria-hidden` and nothing in it is interactive.
- The frame is a `<figure>` named by `title`.
- The page area scrolls if its content is taller than the frame.
- Size the frame from outside (`inline-size`, and `block-size` if it should crop).

**Look:**
- **Window:** a bordered card (`--ui-radius-card`, `--ui-shadow-md`) on `--ui-surface`.
- **Toolbar:** a muted strip, a three-column grid (controls | address | balance), so the address stays centred whatever sits on the left.
- **Address bar:** a lifted pill on `--ui-surface-selected` with `--ui-shadow-xs`, in caption text.
- **Traffic lights:** 12px dots in red-500, yellow-400 and lime-500. They're the one place this component names hues, because they picture a real window. They follow the theme's stops, so they're a little deeper in dark.

**Hooks:** `.ui-browser`, `.ui-browser-toolbar`, `.ui-browser-controls`, `.ui-browser-lights`, `.ui-browser-light` (`[data-light="close|minimize|zoom"]`), `.ui-browser-nav`, `.ui-browser-address`, `.ui-browser-lock`, `.ui-browser-host`, `.ui-browser-path` and `.ui-browser-page`. Knobs: `--ui-browser-toolbar-height`, `--ui-browser-address-width` and `--ui-browser-page-bg`.
