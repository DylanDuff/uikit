# Link

`src/components/UiLink.vue`: an inline text link. CSS: `src/css/components/link.css`, meta: `src/components/link.meta.ts`.

UI SDK has no link component and an anchor needs no behaviour, so this is a plain `<a>` with the kit's styling hooks (the one component that doesn't wrap UI SDK). For a nav item that may be a link or a button, see `LinkOrButton.vue`; for a link styled as a button, use `UiButton` with `#render`.

## Props

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | `accent` `neutral` `muted` | `accent` |
| `size` | `sm` (caption-1) `md` (body) `lg` (headline) | `md` |
| `href` | URL | none |
| `disabled` | boolean: removes `href`, sets `role="link"` + `aria-disabled` | `false` |
| `icon-start`, `icon-end` | an icon name (`src/components/icons.ts`) | none |
| `icon` | an icon name: icon-only, slot text becomes its hidden label | none |

Other attrs (`target`, `rel`, `download`, listeners) fall through to the `<a>`.

```vue
<UiLink href="/docs" icon-end="arrow-right">Read the docs</UiLink>
<UiLink href="/report.pdf" variant="neutral" icon-start="file">Annual report</UiLink>
```

Icons share `IconLabel.vue` and `iconLabelProps` with [UiButton](button.md) and scale with the text (the `--ui-icon-size-text` role).

## Look

- **accent:** `--ui-link` (accent 800, the coloured-text stop) with a faint underline (35% of the text colour); hover turns the text `--ui-link-hover` (accent 900) and the underline solid. `link` on surface, raised and muted is in `pnpm check:contrast`.
- **neutral:** body text colour, same underline behaviour.
- **muted:** muted text, no underline until hover, then body text.
- **disabled:** `--ui-text-disabled`, no hover.

## Styling hooks

| Selector | Meaning |
| --- | --- |
| `.ui-link` | Root |
| `[data-variant]`, `[data-size]` | Wrapper props |
| `[data-icon-only]` | Icon-only (no underline) |
| `[aria-disabled]` | Disabled |

## Local custom properties

`--ui-link-color`, `--ui-link-color-hover`, `--ui-link-underline`, `--ui-link-font-size`. Variants and sizes only reassign these.


## In prose

Plain elements inside [`.ui-prose`](prose.md) share this component's rules: the prose selectors are listed beside this component's own in its CSS file, so change them together.
