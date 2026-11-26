# OTP input

`src/components/UiOtpInput.vue` wraps UI SDK's [`OTPInput`](../../node_modules/@ui-sdk/vue/docs/components/otp-input.md) in a `Field`. CSS: `src/css/components/otp.css` (slots reuse `.ui-control` from `control.css`). Meta: `otp-input.meta.ts`.

```vue
<UiOtpInput v-model:value="code" name="code" @value-commit="verify">Verification code</UiOtpInput>
<UiOtpInput :length="4" :group-size="0" pattern="alphanumeric">Room code</UiOtpInput>
```

| Prop | Values | Default |
| --- | --- | --- |
| `length` | number of characters (slots) | `6` |
| `groupSize` | slots per group, with a dash between groups; `0` = one group | `3` |
| `variant` | `outline` `filled` (as input) | `outline` |
| `size` | `sm` `md` `lg`: square slots of `--ui-control-height-*`, text body / headline / title-2 | `md` |
| `description`, `invalid`, `error` | as on every field | |

The default slot is the label. Other attrs go to `OTPInput`: `value`, `defaultValue`, `v-model:value`, `pattern` (`"digits"` by default, `"letters"`, `"alphanumeric"` or a RegExp), `inputMode`, `name`, `required`, `disabled`, `readOnly`, and `@value-commit` (fires with the whole code once every slot is filled, e.g. to verify it).

**Behaviour (from UI SDK):** a single native input with `autocomplete="one-time-code"`, so phones can offer a code from a message and password managers can fill it. Paste fills every slot, undo works, and characters that don't match `pattern` are ignored. Slots only display the value; there's one tab stop.

**Look:** each slot is a square `.ui-control`: the same rim, soft drop shadow and variants as inputs, with centred tabular characters. The slot typing goes to (`[data-active]`) gets the focus rim and ring. An empty active slot shows a blinking caret (`[data-fake-caret]`, static under reduced motion). An invalid field turns every rim to danger.

**Hooks:** `.ui-otp` (`[data-complete]`, `[data-filled]`, `[data-focused]`), `.ui-otp-group`, `.ui-otp-separator`, `.ui-otp-slot` (`[data-filled]`, `[data-active]`, `[data-fake-caret]`). Knob: `--ui-otp-font-size`.
