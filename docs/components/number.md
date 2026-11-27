# Number

`src/components/UiNumber.vue` shows a number whose digits roll to each new value, using [NumberFlow](https://number-flow.barvian.me) (`@number-flow/vue`). CSS: `src/css/components/number.css`. Timing: the `count` motion preset. Playground: Blocks page, Number section.

```vue
<UiNumber :value="unread" />
<UiNumber :value="price" :format="{ style: 'currency', currency: 'USD' }" />
<UiNumber :value="0.724" :format="{ style: 'percent', maximumFractionDigits: 1 }" />
<UiNumber :value="hidden" prefix="+" />
```

| Prop | Values | Default |
| --- | --- | --- |
| `value` | the number (required) | |
| `format` | `Intl.NumberFormatOptions` (NumberFlow supports most; not `notation: "scientific"/"engineering"`) | |
| `locale` | BCP 47 locale | the page's `lang`, like UI SDK's inputs |
| `prefix`, `suffix` | text around the number, outside the formatter (e.g. `+`) | |
| `animated` | `false` jumps straight to the value | `true` |
| `trend` | `1` digits spin up, `-1` down, `0` each its shortest way, or a function | by the value's direction |
| `motion` | the preset that times it: `--ui-motion-<motion>` | `count` |

**Motion.** NumberFlow animates with Web Animations, so it takes timing objects, not CSS. `UiNumber` reads `--ui-motion-<motion>-duration` and `-ease` from its own computed style on mount (`readMotionTiming` in `src/components/motion.ts`) and uses them for NumberFlow's transform, spin and opacity timing. A subtree that retunes the preset retunes its numbers. `count` is spring-smooth over 250ms: physical, no overshoot, under the 300ms UI limit. Under `prefers-reduced-motion` NumberFlow skips animation (its `respectMotionPreference`, on by default); the CSS reset can't reach Web Animations, so this matters.

**Look.** Digits are tabular (`font-variant-numeric: tabular-nums`). NumberFlow renders in a shadow root and inherits font and colour. Its own knobs `--number-flow-mask-height` / `--number-flow-mask-width` set the soft fade at the edges of rolling digits. The element reads as `role="img"` with the formatted value as its label.

## Animated number fields (inputs)

`AnimatedNumberField.vue` (internal) lays a `UiNumber` over a real `<input class="ui-control-input">` in one grid cell, so the input stays the focusable, editable, accessible control while the shown digits roll.

- **Not editing:** the input's text and caret are transparent; the `UiNumber` shows the value. Steppers, arrow keys, the wheel, scrubs, colour-area drags and code updates all roll the digits, including while the input is focused (Tab in, press ArrowUp).
- **Editing:** typing (`beforeinput`), or a click into the input (to place the caret or select) switches to the plain input and hides the copy. Editing ends on blur, on Enter, or when the value changes to text the user didn't type (a step rewrote the input).
- The copy keeps animating while hidden, so the first step after typing rolls too.
- Props: `value` (`number | null`; null shows the plain input, e.g. a placeholder), `format`, `locale`, `align` (`start` / `center` / `end`: sets both the input's `text-align` and where the copy sits), `animated`, and `v-model:editing` to share the state with a decorative copy (the slider input's fill passes a text span instead of an input).
- Hooks: `.ui-number-field[data-value][data-editing][data-align]`, `.ui-number-field-display`. The field takes the input's place in a `.ui-control` frame (flex 1), so frame selectors target the field, not the input.
- Mobile: below 48rem the field's font size is at least 1rem along with the input (`text-entry.css`), so the copy keeps lining up with the iOS 16px rule.

Where it's used:

| Component | What rolls |
| --- | --- |
| `UiNumberInput` | the value, via the group's slot `state.value`, with the input's `format` / `locale` |
| `UiSliderInput` | the value (and its copy in the fill), on steps and drags |
| `UiColorPicker` | channel fields (RGB / HSL / HSB) and opacity %, via `ColorChannelField.vue`, which reads each channel's number back from its input's text whenever the colour changes |
| `UiSlider` | the shown value (`SliderValue` slot; a range shows two, joined with an en dash), on keyboard steps and drags |
| `UiProgress` | the value text, formatted like UI SDK's (percent of the range by default); a function `format` shows its text as is |
| `UiSidebar`, segments / tabs | numeric badges (`CountText.vue`: numbers roll, text such as "New" doesn't) |
| `UiAvatarStack` | the `+N` overflow |
| Playground toolbar | the zoom percentage |
