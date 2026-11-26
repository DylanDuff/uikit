# Chip and status dot

BoardUI's [chip](https://www.boardui.com/components/chip) and StatusDot. They're static labels and indicators, not controls, so there's no UI SDK part. Files: `src/components/UiChip.vue` and `UiStatusDot.vue`; CSS `src/css/components/chip.css`; metas `chip.meta.ts` and `status-dot.meta.ts`.

```vue
<UiChip variant="lime">+12.5%</UiChip>
<UiChip variant="cyan" size="lg">$3.252</UiChip>
<UiChip variant="rose" size="sm">Backend Engineer</UiChip>
<UiChip variant="lime" dot>Active</UiChip>
<UiChip variant="cyan" pill>Beta</UiChip>

<UiStatusDot variant="lime" />
<UiStatusDot variant="red" pulse aria-label="Offline" />
```

## Chip

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | the colour: `neutral` `gray` `soft` `lime` `rose` `yellow` `cyan` `blue` `red` | `neutral` |
| `size` | BoardUI's emphasis levels: `sm` (caption, 24px, for tags), `md` (body, 24px, for statuses and deltas), `lg` (body, 28px, for values) | `md` |
| `dot` | leads with a status dot in the chip's colour (gray and soft take the neutral dot) | `false` |
| `icon` | leads with an icon (`IconName`); ignored when `dot` is set | |
| `pill` | fully rounded ends (`--ui-radius-pill`) with 8px inline padding | `false` |

The default slot is the text.

**Look:** the colour's tint behind same-hue text, medium weight, its own 6px radius (`--ui-chip-radius`, BoardUI's; not the shared `--ui-radius-chip` role), no border or shadow.
- **Hues:** 100 tint with 800 text (from 6.4:1 to 9.6:1 across themes).
- **neutral:** the tertiary surface with full-strength text. BoardUI uses secondary text here, but that's about 4:1 on our tertiary, below AA.
- **gray:** the muted surface with text.
- **soft:** the muted surface with muted text.

A dot inside a chip drops its halo, because the chip's tint already plays that part.

## Status dot

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | `neutral` or a hue (as chip, without gray and soft) | `neutral` |
| `size` | `sm` `md` `lg`: 10 / 12 / 16px halo, dot at half | `md` |
| `pulse` | a slow halo that breathes out, for live states; off under reduced motion | `false` |

**Accessibility:** a dot is decorative (`aria-hidden`) by default, for use next to text that already states the status. With `aria-label`, it becomes `role="img"` with that name.

**Look:** a solid dot (the hue's 500; neutral uses `--ui-text-subtle`) in a soft halo (its 100; neutral uses the tertiary surface). It's drawn as one element with a `radial-gradient(circle closest-side, …)`.

## Colour knobs

Every colour sets three knobs, shared by both components: `--ui-badge-tint` (100), `--ui-badge-ink` (800) and `--ui-badge-solid` (500). Chips and dots are the one place components name hues directly. They do it through these stops' documented roles, so the colours follow the theme. Each hue's 800-on-100 pair is in `pnpm check:contrast`. To add a colour: add the hue in `tokens.config.mjs`, run `pnpm tokens`, add a `[data-variant]` rule to `chip.css`, add it to `hueColors` in `chip.meta.ts`, and add it to the chip pairs in `scripts/check-contrast.mjs`.

Other knobs: `--ui-chip-radius`, `--ui-chip-height`, `--ui-chip-font-size`, `--ui-chip-line-height` and `--ui-status-dot-size`.
