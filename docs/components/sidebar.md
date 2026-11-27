# Sidebar

`src/components/UiSidebar.vue` is app navigation: a `<nav>` of items in labelled groups, with nested sections and an icon-rail collapsed state. Nested lists use UI SDK's [`Collapsible`](../../node_modules/@ui-sdk/vue/docs/components/collapsible.md). CSS: `src/css/components/sidebar.css`. Playground: Blocks → Sidebar (`playground/sections/SidebarSection.vue`, a small app in a [`UiAppShell`](app-shell.md)). To lay it out beside a page, see [App shell](app-shell.md).

```vue
<UiSidebar v-model:collapsed="rail" :items="nav" :current="route.name" toggle @select="go">
  <template #header="{ collapsed }"><WorkspaceSwitcher :compact="collapsed" /></template>
  <template #footer="{ collapsed }"><AccountRow :compact="collapsed" /></template>
</UiSidebar>
```

```ts
const nav: SidebarEntry[] = [
  { value: "home", label: "Home", icon: "home", href: "/", shortcut: "G H" },
  { value: "inbox", label: "Inbox", icon: "inbox", badge: 12 },
  { type: "group", label: "Workspace", items: [
    { value: "projects", label: "Projects", icon: "folder", items: [
      { value: "website", label: "Website Redesign" },
      { value: "mobile", label: "Mobile App", badge: 3 },
    ] },
  ] },
  { type: "separator" },
  { value: "settings", label: "Settings", icon: "sliders" },
]
```

| Prop | Values | Default |
| --- | --- | --- |
| `items` | `SidebarEntry[]`: items, `{ type: "separator" }`, `{ type: "group", label?, items }` | |
| `current` | the current item's `value`: it gets `aria-current="page"` and lifts | |
| `variant` | `sidebar` (full-height panel with an edge rule) or `inset` (a floating card) | `sidebar` |
| `toggle` | a collapse button in the header ("Collapse Sidebar" / "Expand Sidebar", with `aria-expanded`) | `false` |
| `label` | the navigation landmark's name | `"Main"` |
| `theme` | `light`, `dark` or `glass`: pins the sidebar to that theme's tokens (`data-theme`, the kit-wide `theme` prop) whatever the page's, e.g. a dark sidebar on a light page. Left out, it follows the page | |
| `v-model:collapsed` | the icon-rail state | `false` |

**Items** (`SidebarItem`): `value`, `label`, `icon?`, `href?` (renders an `<a>`, otherwise a button, through the shared `LinkOrButton.vue`), `badge?` (a count or short tag), `shortcut?` (display text), `disabled?` and `items?` (a nested list). `@select` gets the value of any item pressed; links also navigate. Groups and separators go through `toSegments` from `options.ts`, the same segmentation as the popup lists.

**Nesting:** a parent's list opens in a Collapsible, and the chevron turns as it does. A parent opens on its own while one of its children is current; pressing it toggles from then on. Nested items sit under the parent's icon with a guide rule.

**Collapsed (rail):** the width eases from `--ui-sidebar-width` (15rem) to `--ui-sidebar-rail-width` (3.25rem). Only icons show; each item's label moves into a `UiTooltip` on its right, which names it (`type="label"`). The collapse toggle has one too ("Collapse sidebar" / "Expand sidebar"). Group labels, badges, shortcuts and nested lists hide, while separators stay. Pressing a parent in the rail expands the sidebar onto that section, opened. The header and footer slots get `collapsed` (and `toggle`) to adapt, such as an avatar without the name.

**Look:**
- **Surface:** `--ui-surface-pane` (the muted surface in light and dark, a frosted panel in glass), outlined with `--ui-edge` / `--ui-edge-shadow` and blurring what's behind it with `--ui-backdrop` (glass only); `--ui-surface-hover` on hover.
- **Current item:** lifts onto `--ui-surface-selected` with `--ui-shadow-resting` and medium weight, as a selected segment does. Its badge turns accent.
- **Parents of the current item:** full text colour.
- **Disabled items:** the disabled text colour.
- **Body:** scrolls with the kit scrollbar (`.ui-scrollbar`, [scrollbar.md](scrollbar.md)).
- **Motion:** the width, the nested panels and the chevron animate, and all stop under reduced motion.

**Animated digits:** numeric badges roll when the count changes; text badges ("New") don't. See [Number](number.md).

**Hooks:** `.ui-sidebar` (`[data-variant]`, `[data-collapsed]`), `.ui-sidebar-header`, `.ui-sidebar-footer`, `.ui-sidebar-toggle`, `.ui-sidebar-body`, `.ui-sidebar-group-label`, `.ui-sidebar-separator`, `.ui-sidebar-item` (`[aria-current]`, `[aria-disabled]`, `[data-holds-current]`), `.ui-sidebar-icon` / `-label` / `-badge` / `-shortcut` / `-chevron`, `.ui-sidebar-parent` (`[data-open]`), `.ui-sidebar-subpanel` and `.ui-sidebar-sublist`. Knobs: `--ui-sidebar-width`, `--ui-sidebar-rail-width`, `--ui-sidebar-bg`, `--ui-sidebar-item-height`, `--ui-sidebar-radius` and `--ui-sidebar-margin` (inset card; `--ui-radius-panel` and `--ui-space-2`). `--ui-sidebar-nested-radius` is the radius for controls in its corners (the toggle, a workspace switcher in `#header`): the control radius when flush, the card radius minus the inset and border when inset.
