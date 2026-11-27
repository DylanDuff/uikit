# Site header

`src/components/UiSiteHeader.vue` is a marketing site header: brand, a centred row of links and actions, in a bar that sticks to the top of its scroller. It can take over the hero's call to action as the page scrolls. CSS: `src/css/components/site-header.css`. Playground: Layouts → Site header (`playground/sections/SampleSite.vue`, a page in a `UiBrowserFrame`).

```vue
<UiSiteHeader :items="links" :current="route.name" :absorb="heroCta">
  <template #brand><AcmeLogo /></template>
  <template #actions><UiButton variant="ghost" size="sm">Log In</UiButton></template>
  <template #cta><UiButton size="sm">Start Building</UiButton></template>
</UiSiteHeader>

<section class="hero">
  <h1>…</h1>
  <UiButton ref="heroCta" size="lg">Start Building</UiButton>
</section>
```

```ts
const heroCta = ref(null)
const links: NavLink[] = [
  { value: "product", label: "Product", href: "/product" },
  { value: "pricing", label: "Pricing", href: "/pricing" },
]
```

| Prop | Values | Default |
| --- | --- | --- |
| `items` | `NavLink[]` (`src/components/navigation.ts`): `{ value, label, href?, description? }` | `[]` |
| `current` | the current link's `value`: it gets `aria-current="page"` | |
| `absorb` | the hero CTA: an element or a component ref (its root element is used) | |
| `label` | the navigation landmark's name | `"Main"` |
| `v-model:absorbed` | whether the header has taken over the CTA (read only in practice) | `false` |

| Slot | Holds |
| --- | --- |
| `#brand` | the logo, at the start |
| `#actions` | always shown in the last column, also when there are no links (Log in, a `UiOffCanvas` menu button) |
| `#cta` | the call to action after the actions; hidden until absorbed when `absorb` is set |

Links with `href` render `<a>`, others a button; `@select` gets the value of either. They share `LinkOrButton.vue` with the sidebar and the off-canvas menu.

**Presets:**
- **Marketing header:** no `absorb`; the `#cta` always shows.
- **CTA absorbed on scroll:** pass the hero's CTA as `absorb`. The header's `#cta` stays hidden (its column closed, `inert`) until the hero CTA's bottom edge scrolls up under the header's bottom edge. Then its column eases open and the button fades and rises into place, so the CTA looks taken up into the bar. Scrolling back reverses it. A `null` ref (before mount) already counts as absorbing, so the header CTA doesn't flash in first.

**Scroll tracking:** `useScrollPast(bar, target)` in `src/components/scroll.ts` finds the bar's nearest scrolling ancestor (or the document), listens to its scroll and to resize, and updates once a frame. It compares bounding rects, so it also works inside scaled frames like the playground canvas. It gives `scrolled` (the scroller is off the top) and `passed` (the target is under the bar).

**Look:**
- **At the top:** clear, over the page.
- **Scrolled** (`[data-scrolled]`): a translucent surface (`--ui-surface` at 85%) with a 16px backdrop blur and a hairline under it.
- **Layout:** a `1fr auto 1fr` grid, so the links stay centred, capped at `--ui-site-header-max-width` (72rem) with `--ui-inset-card` side padding.
- **Links:** muted text in pill-shaped hover areas; the current link is full text colour and medium weight.
- **Motion:** the bar's background eases with the `toggle` preset, the CTA column opens with `expand` and the button rises with `reveal`; none under reduced motion.

**Hooks:** `.ui-site-header` (`[data-scrolled]`, `[data-absorb]`, `[data-absorbed]`), `.ui-site-header-inner`, `.ui-site-header-brand`, `.ui-site-header-nav`, `.ui-site-header-links`, `.ui-site-header-link` (`[aria-current]`), `.ui-site-header-end`, `.ui-site-header-cta` and `.ui-site-header-cta-inner`. Knobs: `--ui-site-header-height`, `--ui-site-header-max-width`, `--ui-site-header-bg` and `--ui-site-header-blur`.
