# Command and command palette

`src/components/UiCommand.vue` is a searchable list of commands over UI SDK's [`Command`](../../node_modules/@ui-sdk/vue/docs/components/command.md). `UiCommandPalette.vue` puts it in UI SDK's `Dialog`, opened by a trigger button or ⌘K / Ctrl+K. The list uses the **shared popup list** ([popups](popups.md)), the same items as select, combobox and the [token input](token-input.md)'s suggestions. CSS: `src/css/components/command.css`.

```vue
<UiCommand :items="commands" @action="run" />
<UiCommandPalette :items="commands" @action="run" />
```

```ts
const commands: ListEntry[] = [
  { type: "group", label: "Suggestions", items: [
    { value: "new-file", label: "New File", icon: "plus", shortcut: "mod+alt+n" },
    { value: "search", label: "Search Files", icon: "search", description: "in project", shortcut: "mod+p" },
  ] },
  { type: "separator" },
  { type: "group", label: "Preferences", items: [{ value: "keys", label: "API Keys", icon: "key", disabled: true }] },
]
```

**UiCommand props:**
- `items`: list entries (options, `{ type: "separator" }`, `{ type: "group", label?, items }`).
- `placeholder`: default "Type a command or search…".
- `label`: the search field's accessible name, default "Search commands".
- `emptyText`: default "No results".
- `emptyItems`: entries shown instead of `items` on the first page while the search is empty (recent or suggested commands). Typing searches `items`.

Other attrs go to `Command`: `@action` (receives the value; return a Promise to mark the command pending), `v-model:value` (the highlighted command), `query` / `v-model:query`, `v-model:pages`, `filter` (fuzzy by default), `loop`, `status` and `controller`.

**UiCommandPalette props:**
- `items`, `emptyItems`, `placeholder`, `emptyText`: as above.
- `trigger`: default `true`. `false` renders no button: the shortcut (registered with UI SDK's `useShortcut`) and `v-model:open` open it, for an app-wide search with no place on screen.
- `shortcut`: default `"mod+k"`.
- `triggerText`: default "Search…".
- `title`: the dialog's accessible name, visually hidden; default "Command palette".
- `v-model:open`.

`@action` gets the value after the palette closes. The dialog handles Escape, outside presses and returning focus to the trigger.

**Nested pages:** an option with its own `items` opens them as a page of the list, marked by a chevron (`.ui-command-item-chevron`). On a nested page the search icon becomes a back button (`.ui-command-back`); Backspace in the empty field or Escape also goes back. Nested entries take the same shape (groups, separators, options), and values stay unique across pages.

**Preview pane:** give UiCommand (or UiCommandPalette, which forwards it) a `#preview` slot and the surface splits: search across the top, results on the left, the slot on the right (`.ui-command-preview`, `--ui-command-preview-width`, 60%), at 56rem wide. The slot gets `{ value, run }`: the highlighted command's value (including the first, auto-highlighted one) and `run()`, which runs it as Enter would (closing a palette). The list keeps its full height so the pane doesn't jump while filtering. Below 48rem the pane hides. The playground's ⌘K search uses it for live component previews ([playground](../playground.md#search)).

```vue
<UiCommandPalette :items="items" :empty-items="recent" @action="open">
  <template #preview="{ value, run }">
    <MyPreview :value="value" @open="run()" />
  </template>
</UiCommandPalette>
```

**Items:**
- `shortcut` is keys (`"mod+k"`, `"mod+shift+q"`). It runs the command while the list is mounted, even when search hides it, and shows as ⌘K on Apple platforms or Ctrl+K elsewhere (`CommandShortcut`).
- `keywords` add search matches.
- `description` shows muted after the label.

Typing ranks results with fuzzy matching. Matched letters are marked (`<mark>`, semibold), because the label is left to `CommandItemText` (`PopupItemContent`'s `labelledText`), which writes the marks itself. Groups and separators drop out when filtering empties them.

**Look:** a `.ui-popup` surface with a search header ruled off below (search icon, borderless input at `--ui-control-height-lg`). It is roomier than the other popups, since a palette is scanned as much as picked from: a 6px list inset (the nested radius follows it), rows padded by `--ui-command-item-padding` (8px × 12px) with a 12px icon gap, group headings and separators with extra space, and a taller search row whose icon lines up with the row icons. The list scrolls past `--ui-command-max-height` (24rem), and an empty search shows a centred message. The palette sits 15vh from the top, centred, over a 24% black backdrop; there its border is transparent, since a hairline muddies the edge against the dim (inline lists keep it). Both appear and disappear instantly, with no fade: the palette is opened from the keyboard many times a day, so animating it would only slow it down. The trigger is a secondary button with a search icon and the shortcut.

**Hooks:** `.ui-command` (`[data-preview]` with a preview pane), `.ui-command-search`, `.ui-command-back`, `.ui-command-input`, `.ui-command-list`, `.ui-command-item-chevron`, `.ui-command-empty`, `.ui-command-preview`, `.ui-command-dialog`, `.ui-dialog-backdrop` and `.ui-command-trigger`. Knobs: `--ui-command-width`, `--ui-command-max-height`, `--ui-command-item-padding` and `--ui-command-preview-width`.
