# Switch

`src/components/UiSwitch.vue` wraps UI SDK's [`Switch`](../../node_modules/@ui-sdk/vue/docs/components/switch.md) and `SwitchThumb` in a `Field`. CSS: `src/css/components/switch.css`. Meta: `src/components/switch.meta.ts`.

```vue
<UiSwitch v-model:checked="digest" description="A summary of your week, every Monday.">
  Weekly digest
</UiSwitch>
<UiSwitch name="two-factor" required :invalid="!twoFactor" error="Turn this on to continue.">
  Two-factor authentication
</UiSwitch>
```

## Props

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | `accent` `neutral` (on-track colour) | `accent` |
| `size` | `sm` `md` `lg` | `md` |
| `description` | supporting text under the label | |
| `invalid` | show the field as invalid (form library, server error) | |
| `error` | message while invalid; without it the browser's message shows | |

The default slot is the label, which names the switch, and clicking it toggles. Everything else goes to UI SDK's `Switch` (`inheritAttrs: false`): `checked`, `defaultChecked`, `v-model:checked`, `@checked-change`, `disabled`, `readOnly`, `required`, `name`, `value`, `form`.

## Behaviour (from UI SDK)

- Renders a `button` with `role="switch"` and `aria-checked`, plus a hidden checkbox that takes part in forms.
- Space toggles; Enter submits the form and never toggles.
- `readOnly` stays focusable and submitted but ignores presses; `disabled` does neither.
- `required` blocks submission until on; in the Field, the error shows under the switch.

## Look and feel

- **Track:** a flat, slightly recessed pill (inset shade). Off uses `--ui-surface-tertiary`. On uses the variant colour, with a rim one shade darker (`color-mix(in oklab, <on>, var(--ui-shade) 15%)`). No button lighting, by design.
- **Thumb:** `--ui-handle` with the lifted `--ui-shadow-control-subtle`. On the neutral variant's dark-mode track it uses `--ui-surface` instead, so it stays visible.
- **Press:** the thumb stretches 20% toward the side it will move to.
- **Focus:** 3px soft ring. **Invalid:** danger rim plus a danger ring. **RTL:** the thumb travels the other way.

## Styling hooks

| Selector | Meaning |
| --- | --- |
| `.ui-switch-field` | `Field` wrapper; `.ui-switch-row`, `.ui-switch-text` lay out label/description and switch |
| `.ui-switch` | Track (`[data-slot="switch"]`); `[data-variant]`, `[data-size]` |
| `[data-slot="switch-thumb"]` | Thumb |
| `[data-checked]` / `[data-unchecked]` | On / off (track and thumb) |
| `[data-disabled]`, `[data-readonly]`, `[data-required]` | States (track and thumb) |
| `[data-invalid]` | Field invalid (track only) |

## Local custom properties

`--ui-switch-thumb-size` (sets the whole geometry: track = 1.9 × thumb + inset), `--ui-switch-inset`, `--ui-switch-on`, `--ui-switch-off`, `--ui-switch-thumb`, `--ui-switch-rim`, `--ui-switch-shadow`, `--ui-switch-ring`, `--ui-switch-font-size` (on the field).
