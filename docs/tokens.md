# Tokens

All tokens are CSS custom properties prefixed `--ui-`. The values are placeholders until the visual direction is settled.

## Primitive (`primitives.css`)

| Group | Tokens |
| --- | --- |
| Neutral | `--ui-neutral-{0,50,100…900,950}` (oklch) |
| Accent | `--ui-accent-{300,400,500,600}` |
| Status | `--ui-red-500`, `--ui-green-500`, `--ui-amber-500` |
| Space | `--ui-space-{0,1,2,3,4,5,6,8,10,12,16}` (4px base, rem) |
| Radius | `--ui-radius-{sm,md,lg,full}` |
| Type | `--ui-font-{sans,mono}`, `--ui-text-{xs…2xl}`, `--ui-weight-*`, `--ui-leading-*` |
| Motion | `--ui-duration-{fast,normal,slow}`, `--ui-ease-{out,in-out}` |
| Elevation | `--ui-shadow-{sm,md,lg}` |
| Z-index | `--ui-z-{dropdown,overlay,modal,toast,tooltip}` |

## Semantic (`semantic.css`)

Components consume these colour tokens, never primitive colours.

| Token | Use |
| --- | --- |
| `--ui-surface`, `-muted`, `-raised`, `-hover`, `-active` | Backgrounds |
| `--ui-text`, `-muted`, `-subtle`, `-on-accent` | Foregrounds |
| `--ui-border`, `-strong` | Borders and dividers |
| `--ui-accent`, `-hover` | Primary actions, selection |
| `--ui-focus-ring` | `:focus-visible` outline |
| `--ui-danger`, `--ui-success`, `--ui-warning` | Status |

Space, radius, type, motion, shadow and z-index primitives may be used directly by components; they carry no theme.
