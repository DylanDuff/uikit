# Accordion

`src/components/UiAccordion.vue` wraps UI SDK's [`Accordion`](../../node_modules/@ui-sdk/vue/docs/components/accordion.md): heading rows that open panels in place. CSS: `src/css/components/accordion.css`. Meta: `accordion.meta.ts`.

```vue
<UiAccordion :items="faq" :default-value="['billing']" />

<UiAccordion :items="settings" variant="separated" multiple>
  <template #profile><ProfileForm /></template>
  <template #security><SecuritySettings /></template>
</UiAccordion>
```

| Prop | Values | Default |
| --- | --- | --- |
| `items` | `AccordionEntry[]`: `{ value, title, description?, icon?, disabled?, content? }` | |
| `variant` | `divided` (rules between rows), `contained` (rows on a muted tray; the open row lifts onto the selected surface), `separated` (each row its own card) | `divided` |
| `size` | `sm` `md` `lg`: body / headline / title-3 text, 12 / 16 / 20px row padding | `md` |
| `indicator` | `chevron` (turns over when open) or `plus` (turns into ×) | `chevron` |

Each panel is the slot named after its item's `value` (`{ item }` in scope), or the item's plain-text `content`. Other attrs go to `Accordion`: `defaultValue` / `v-model:value` (open values), `multiple`, `collapsible`, `disabled`, `controller` and `@value-change`.

**Behaviour (from UI SDK):** each heading is a button in a heading element. Enter or Space toggles it, and one item is open at a time unless `multiple`. Closed panels use `hidden="until-found"` (`hiddenUntilFound` is on by default), so the browser's find-in-page can reach their text and open them.

**Motion:** the panel's height eases between 0 and its measured height (`--accordion-panel-height`) over `--ui-accordion-duration` (the `expand` motion preset, 250ms). Meanwhile its content fades in, settles 4px and sharpens from a 2px blur. The indicator turns with the same timing. Reduced motion turns it all off.

**Look:**
- **Rows:** the title in text colour, an optional muted description below, and an optional icon in a 32px muted tile; the body lines up with the title past the icon. Panel text is muted.
- **Indicator:** subtle when closed, muted on hover, full text colour when open.
- **Focus:** an inset ring.
- **Disabled items:** at 50% opacity.

**Hooks:** `.ui-accordion` (`[data-variant]`, `[data-size]`, `[data-indicator]`), `.ui-accordion-item` (`[data-open]`, `[data-closed]`, `[data-disabled]`), `.ui-accordion-trigger`, `.ui-accordion-icon`, `.ui-accordion-title`, `.ui-accordion-description`, `.ui-accordion-indicator`, `.ui-accordion-panel` (`[data-starting-style]`, `[data-ending-style]`) and `.ui-accordion-content`. Knobs: `--ui-accordion-font-size`, `--ui-accordion-row-padding`, `--ui-accordion-inset` and `--ui-accordion-duration`.
