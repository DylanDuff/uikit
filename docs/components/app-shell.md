# App shell

`src/components/UiAppShell.vue` lays out an app: a sidebar beside the page, where the page has an optional header bar over content that scrolls on its own. CSS: `src/css/components/app-shell.css`. Playground: Layouts → App shell (and Blocks → Sidebar, which uses it too; both render `playground/sections/SampleApp.vue`).

```vue
<UiAppShell variant="inset" style="block-size: 100dvh">
  <template #sidebar>
    <UiSidebar v-model:collapsed="rail" :items="nav" :current="route.name" toggle />
  </template>
  <template #header>
    <h1 class="ui-text-headline-semibold">{{ title }}</h1>
    <UiButton size="sm">New Item</UiButton>
  </template>
  <RouterView />
</UiAppShell>
```

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | `sidebar` (the sidebar sits flush at the edge with its rule, the page fills the rest) or `inset` (the page is a rounded card on the sidebar's muted backdrop) | `sidebar` |
| `framed` | a border and corners of its own, for previews and embeds. Inset, the corners are concentric with the card: card radius + gutter + 1px (see Nested radius in [tokens](../tokens.md)) | `false` |

| Slot | Holds |
| --- | --- |
| `#sidebar` | usually a `UiSidebar`; anything else works |
| `#header` | a bar over the page (title, actions); left out, there's no bar |
| default | the page; it scrolls inside the shell |

**Presets:**
- **Sidebar:** `variant="sidebar"` with a `UiSidebar variant="sidebar"`.
- **Sidebar with a rounded content container:** `variant="inset"` with a `UiSidebar variant="sidebar"`. The shell takes the muted backdrop and the sidebar drops its rule and background onto it, so only the page reads as a card.
- **Dark sidebar on a light page:** either preset with `UiSidebar theme="dark"`. In the inset shell the backdrop takes the sidebar's theme too, since it reads as the sidebar's surface, while the page card returns to the page's theme (`color-scheme: var(--ui-scheme)`). On a dark page nothing changes. `theme="glass"` frosts the sidebar; the inset backdrop stays the page's (glass is a material, not a colour scheme, so the `:has()` switch only covers light and dark). Playground: the App shell and Sidebar sections' theme picker.
- **Floating sidebar and page:** `variant="inset"` with a `UiSidebar variant="inset"`. Both are cards on the backdrop (Blocks → Sidebar, inset).

**Sizing:** the shell fills its container (`block-size: 100%`). Give it `100dvh` for a full-window app, or size the frame around it. The header doesn't scroll; the content does.

**Look:**
- **Page:** `--ui-surface`. The header bar is `--ui-app-shell-header-height` (3.5rem) tall, with `--ui-inset-card` side padding and a hairline under it.
- **Inset:** the card sits `--ui-app-shell-gutter` (`--ui-space-2`) from the edges (not on the sidebar side), with `--ui-app-shell-card-radius` (`--ui-radius-panel`), a border and `--ui-shadow-xs`. A floating sidebar (`UiSidebar variant="inset"`) takes the same radius and gutter.

**Theme:** `.ui-app-shell-main` always takes the page's theme (`--ui-scheme`) and sets its own text colour, so an inset shell can switch its backdrop with `:has(> .ui-sidebar[data-theme])` without darkening the page.

**Hooks:** `.ui-app-shell` (`[data-variant]`, `[data-framed]`), `.ui-app-shell-main`, `.ui-app-shell-header` and `.ui-app-shell-content`. Knobs: `--ui-app-shell-card-radius`, `--ui-app-shell-frame-radius`, `--ui-app-shell-bg`, `--ui-app-shell-page-bg`, `--ui-app-shell-gutter` and `--ui-app-shell-header-height`.
