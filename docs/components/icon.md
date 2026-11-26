# Icon

`UiIcon` (`src/components/UiIcon.vue`) renders one icon from the kit's hand-drawn set in `src/components/icons.ts`. That file is the **only** place icon drawings live: components (checkbox tick, select chevron, input clear button, code block copy, sidebar, site header, off-canvas menu…) and the playground (toolbars, section pickers) all render through `UiIcon`, so editing a drawing there changes it everywhere.

## Drawing rules

- 16px grid (`viewBox="0 0 16 16"`).
- Strokes only: 1.5px, round caps and joins, no fills. Colour is `currentColor`.
- Each entry is an `IconShape`: `paths` (stroked path data) and optional `circles` (`[cx, cy, r]`).
- Coordinates on .25 steps keep strokes crisp at 1x and 2x.

## Usage

```vue
<UiIcon name="search" />
```

- Decorative (`aria-hidden`): label the control that holds it.
- Size: `--ui-icon-size` (default `1rem`) on the icon or any ancestor, or set `inline-size`/`block-size` directly.
- `IconName` is the union of the registry's keys, so a typo fails `pnpm typecheck`.

## Icons in buttons and links

`UiButton` and `UiLink` take `icon-start`, `icon-end`, or `icon` (icon-only, label kept as hidden text). The props are `iconLabelProps` in `icons.ts`, rendered by `IconLabel.vue`; reuse both for any new control that shows a label with icons.

## Adding or editing an icon

1. Add or change the entry in `icons.ts` (a short comment saying where it is used helps).
2. Check it on the playground's **Icons** page, which lists every entry at 2x with its name; new entries appear there without any other change.
3. Don't inline `<svg>` icons in components or the playground; add them to the registry instead. (The avatar's generated placeholder image in `avatar.meta.ts` is an image, not an icon.)
