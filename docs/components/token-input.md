# Token input

`src/components/UiTokenInput.vue` is BoardUI's [token input](https://www.boardui.com/components/token-input): a prompt field where `@` adds files and people and `/` runs commands, each inserted as an atomic chip. It's built on UI SDK's [`TokenInput`](../../node_modules/@ui-sdk/vue/docs/components/token-input.md) and [`TriggerMenu`](../../node_modules/@ui-sdk/vue/docs/components/trigger-menu.md). The suggestions use the **shared popup list** ([popups](popups.md)), the same items as select, combobox and the [command palette](command.md). CSS: `src/css/components/token-input.css`.

```vue
<UiTokenInput v-model:value="draft" :triggers="triggers" removable placeholder="Ask anything…" @submit="send">
  Message
</UiTokenInput>
```

```ts
const triggers: TokenTrigger[] = [
  { char: "@", type: "file", title: "Files", items: [{ value: "app/page.tsx", label: "page.tsx", description: "app", icon: "file" }] },
  { char: "/", type: "command", title: "Commands", boundary: "start", tone: "accent", items: commands },
  { char: "#", type: "issue", title: "Issues", emptyText: "No issues match", items: issues },
]
```

| Prop | Values | Default |
| --- | --- | --- |
| `triggers` | `TokenTrigger[]`: `{ char, type, title?, items, boundary?, tone?, emptyText? }` | |
| `placeholder` | shown while empty | |
| `removable` | an × on each chip (Backspace always removes) | `false` |
| `description`, `invalid`, `error` | as on every field | |

The default slot is the label. Other attrs go to `TokenInput`: `value`, `defaultValue`, `v-model:value` (a `TokenInputValue`: text and tokens in order), `name` (submits the codec text), `submitShortcut` (`"enter"` or `"mod+enter"`), `tokenDeletion` (`"whole"`, `"select"` or `"revert"`), `disabled`, `readOnly`, `@submit` and `@value-change`. Use `toText` / `fromText` from `@ui-sdk/vue/token-input` to turn the value into a string like `Review [@sidebar.tsx](file:components/sidebar.tsx)` and back.

**Triggers:**
- `items` are list options (`ListOption`): label, `icon`, `description` (muted, after the label) and `keywords` (extra matches).
- Matching starts at a word start; with `boundary: "start"`, only at the very start (commands).
- The menu filters as you type. `title` heads the menu, and `emptyText` keeps it open with a message when nothing matches. Without `emptyText` it closes.
- `tone: "accent"` draws that trigger's chips in accent.

**Keyboard (from UI SDK):**
- A trigger opens its menu at the caret.
- ↑ ↓ move the highlight, with focus staying in the field.
- Enter or Tab inserts the highlighted item as a chip.
- Escape closes the menu.
- ← → cross a chip in one press.
- Backspace removes a chip.
- ⌘Z / ⇧⌘Z undo and redo, chips included.
- Enter sends when no menu is open; Shift+Enter breaks the line.

**Look:**
- **Frame:** a `.ui-control` (the input's rim, shadow, variants and focus ring) that grows with its lines up to `--ui-token-input-max-height` (10rem), then scrolls.
- **Chips:** inline, 6px radius, medium weight, on `--ui-surface-hover`, with the item's icon. Accent chips use `accent-100` / `accent-800`. Selected chips get a focus ring, pending ones fade, and unresolved ones turn warning.
- **Menu:** opens 6px under the caret, at least 16rem wide, using `--ui-popup-min-width`. Popup lists normally match their anchor, and a caret has no width.

**Hooks:** `.ui-token-input`, `.ui-token-input-editor` (`[data-empty]`), `.ui-token` (`[data-tone]`, `[data-selected]`, `[data-pending]`, `[data-unresolved]`, `[data-token-type]`), `.ui-token-remove` and `.ui-token-menu`. Knobs: `--ui-token-input-max-height`, `--ui-token-bg` and `--ui-token-text`.
