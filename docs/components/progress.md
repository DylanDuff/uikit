# Progress and meter

`src/components/UiProgress.vue` is a labelled bar in two modes on one look. CSS: `src/css/components/progress.css`. Meta: `progress.meta.ts`.

| Mode | UI SDK | Role | For |
| --- | --- | --- | --- |
| progress (default) | [`Progress`](../../node_modules/@ui-sdk/vue/docs/components/progress.md) | `progressbar` | a task heading to done (upload, import); a `null` value is indeterminate |
| `meter` | [`Meter`](../../node_modules/@ui-sdk/vue/docs/components/meter.md) | `meter` | a reading in a known range (storage, seats, quota); always has a value |

```vue
<UiProgress :value="uploaded" :max="total">Uploading</UiProgress>
<UiProgress :value="null">Connecting</UiProgress>

<UiProgress meter :value="7.2" :max="10" :format="(v) => `${v} of 10 GB`" :warning="8" :critical="9.5">Storage</UiProgress>
<UiProgress meter :value="19" :max="20" :format="(v) => `${v} of 20`" :warning="18" :critical="20"
  description="Add seats before inviting more teammates.">Seats</UiProgress>
<UiProgress meter :value="96" :format="{ style: 'percent' }" :warning="80" :critical="95">API requests this month</UiProgress>
```

| Prop | Values | Default |
| --- | --- | --- |
| `value` | a number between `min` and `max`; `null` is indeterminate (progress), or 0 (meter) | `null` |
| `meter` | use the Meter role | `false` |
| `warning`, `critical` | thresholds in the value's units. Past one, the fill turns `--ui-warning-solid` (yellow-500) or `--ui-danger` | |
| `variant` | `accent`, `neutral` (fill in text colour) | `accent` |
| `size` | `sm` `md` `lg`: track 4 / 6 / 8px; caption-1 / body / headline text | `md` |
| `showValue` | the formatted value at the end of the header | `true` |
| `description` | muted caption under the bar, linked by `aria-describedby` | |

**Thresholds:** they rise by default, so at or above a threshold is worse (quota, usage). Set `critical` below `warning` for readings where low is bad, like a battery. Critical wins over warning. The thresholds are visual only, so say the severity in the text or description as well.

**Slots:** the default slot is the label (`ProgressLabel` / `MeterLabel`, which names the bar), and `#value` replaces the visible value text. Other attrs go to the UI SDK root: `min`, `max`, `format` (`Intl.NumberFormat` options or a function of the value, shared by the visible value and screen readers), `locale` and `getValueLabel` (a fuller spoken value, e.g. "750 of 1000 requests").

**Look:** the header is the label (text colour, regular weight) at the start and a muted tabular value at the end. Below it is a pill track (`--ui-surface-tertiary`) whose fill width UI SDK sets inline; the width eases as the value changes. Indeterminate shows a 40% fill sweeping across; with reduced motion it's a still, faded full fill instead.

**Animated digits:** the value text rolls as the value changes (formatted like UI SDK's own: percent of the range by default). A function `format` shows its text as is. See [Number](number.md).

**Hooks:** `.ui-progress` (`[data-variant]`, `[data-size]`, `[data-level="warning|critical"]`; on progress, also `[data-indeterminate]`, `[data-progressing]` and `[data-complete]`), `.ui-progress-header`, `.ui-progress-label`, `.ui-progress-value`, `.ui-progress-track`, `.ui-progress-indicator` and `.ui-progress-description`. Knobs: `--ui-progress-fill`, `--ui-progress-track`, `--ui-progress-height` and `--ui-progress-font-size`.
