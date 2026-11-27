# Rich text editor

`src/components/UiEditor.vue` is a WYSIWYG field. Three layers, each doing one job:

| Layer | What it does | Where |
| --- | --- | --- |
| Engine | The document, selection, marks, undo, paste, Markdown-style input rules | Tiptap 3 (`@tiptap/vue-3`, `StarterKit`; ProseMirror underneath), configured in `editor.ts` |
| Controls | Toolbar, toggles, text style menu, link popover, tooltips | UI SDK `Toolbar`, `ToggleGroup`/`Toggle`, `Menu`, `Popover`, plus `UiTooltip`, `UiInput`, `UiButton` |
| Content | How the text looks | `.ui-prose` on the editable element (`prose.css`), so the editor shows text as it will be published |

CSS: `src/css/components/editor.css`, on top of the shared `.ui-control` frame (`control.css`). Meta: `editor.meta.ts`. Playground: Inputs page, "Rich text editor".

```vue
<UiEditor v-model:value="html" placeholder="Write something…" description="Shown on the changelog.">Release notes</UiEditor>
<UiEditor default-value="<p>Hello</p>" aria-label="Comment" :toolbar="false" size="sm" />
```

## Props

| Prop | Values | Default |
| --- | --- | --- |
| `value` / `v-model:value` | HTML. An empty document is `""` (not `<p></p>`) | |
| `defaultValue` | HTML, uncontrolled start | `""` |
| `placeholder` | shown while the document is one empty block | `""` |
| `variant` | `outline`, `filled` (as input) | `outline` |
| `size` | `sm` `md` `lg`: frame text, tool size (24 / 28 / 36px), min height (112 / 144 / 176px) and the prose size (`data-size` on `.ui-prose`) | `md` |
| `toolbar` | `false` keeps only the keyboard shortcuts | `true` |
| `disabled` | dims, stops editing, toolbar inert | `false` |
| `readOnly` | readable and selectable; no toolbar, muted surface | `false` |
| `description`, `invalid`, `error` | as on every field | |
| `ariaLabel` | name without a visible label | |
| `theme` | shared theme prop; the menu and popover carry it too | |

The default slot is the label; clicking it focuses the text. Events: `update:value` and `value-change`, both with the HTML. The component exposes `editor` (Tiptap's `Editor`, a shallow ref) for anything the props don't cover: `editor.value?.getJSON()`, `editor.value?.commands.setContent(…)`.

**Accessibility:** the editable element is `role="textbox"` with `aria-multiline`, labelled by the label (or `ariaLabel`), described by the description and error, with `aria-invalid` / `aria-readonly` / `aria-disabled`. The toolbar is one tab stop (arrow keys between items, Down opens the text style menu); every tool is named by its tooltip (`type="label"`) and announces its shortcut through `aria-keyshortcuts`.

## Toolbar

`EditorToolbar.vue` lays out, left to right:

1. **Text style** (`EditorBlockMenu.vue`): a `Menu` radio group on the popup list, its trigger rendered through `ToolbarButton` and named after the block at the caret. Text, Heading 1 to 3, Code block.
2. **Marks** (`EditorToolGroup.vue`, `multiple`): bold, italic, underline, strikethrough, inline code.
3. **Link** (`EditorLinkPopover.vue`): pressed inside a link. A `Popover` with a URL field (`UiInput`), Apply and, inside a link, Remove. Apply links the selection, updates the whole link at the caret (`extendMarkRange`), or inserts the URL as linked text when nothing is selected. Bare domains get `https://` (`normalizeUrl`). However the popover closes, focus returns to the text.
4. **Lists and quote** (`EditorToolGroup.vue`, single): bulleted list, numbered list, quote. Pressing the pressed one unwraps.
5. **Undo, redo** (pushed to the end): `ToolbarButton`s, disabled (still focusable) while there's nothing to step to.

Tools are data (`EditorTool` in `editor.ts`: `value`, `label`, `icon`, `shortcut`, `active`, `can`, `run`), so one list feeds the toggles, tooltips and menu. Toggle groups are controlled by the editor: their `value` is `activeValues(editor, tools)`, and a press runs only the tool whose state changed (`runTool` chains `.focus()` first so the selection comes back). Add a tool by adding an entry to the right list; add a group by passing a new list to `EditorToolGroup`.

Reactivity: `@tiptap/vue-3`'s `Editor` keeps its state in a Vue ref, so anything calling `editor.isActive` / `editor.can()` in a template or computed re-renders on every transaction.

## Keyboard

Tiptap's own bindings (`mod` is ⌘ on Apple platforms, Ctrl elsewhere), shown in each tool's tooltip:

| Keys | Does |
| --- | --- |
| `mod+b` / `mod+i` / `mod+u` | bold / italic / underline |
| `mod+shift+s` / `mod+e` | strikethrough / inline code |
| `mod+k` | open the link popover (kit binding, `editorExtensions({ onLinkShortcut })`; only with the toolbar) |
| `mod+alt+0` … `mod+alt+3` | text / heading 1 to 3 |
| `mod+alt+c` | code block |
| `mod+shift+8` / `mod+shift+7` / `mod+shift+b` | bulleted list / numbered list / quote |
| `mod+z` / `mod+shift+z` | undo / redo |

Markdown-style input rules work while typing: `#`, `##`, `###` + space, `-` or `*` + space, `1.` + space, `>` + space, ```` ``` ````, `**bold**`, `*italic*`, `` `code` ``, `---`. Typed and pasted URLs autolink.

## Content and prose

The editable element carries `class="ui-prose ui-editor-content ui-control-surface"` and `data-size`. Prose styles only class-less elements, so the editor must not put classes on content nodes:

- The placeholder is the kit's own decoration (`Placeholder` in `editor.ts`): `[data-placeholder]` on the first block while the document is a single empty text block, drawn by `editor.css` with `::before`. Tiptap's Placeholder extension adds classes and isn't used.
- Links get `rel="noopener noreferrer nofollow"` and no `target` (Tiptap's default `target="_blank"` is dropped); they don't open on click while editing.
- `editor.css` sets `--ui-prose-measure: none` so the text fills the frame, trims the first and last block margins, colours the caret (`--ui-accent`) and selection, and draws ProseMirror's selected-node outline and gap cursor. Nothing else in the content is styled here: change how text looks in `prose.css`.

## Frame

`.ui-editor` is a `.ui-control`, so the rim, hover, focus ring, invalid ring (`[data-invalid]`), disabled dimming, read-only surface and the `filled` variant come from `control.css`. Focus shows while the text has focus (`.ui-control:has(.ui-control-surface:focus)`, added for this frame). The toolbar's divider stays `--ui-border` in every state. Tools sit `space-1` inside the frame, so their corners use `--ui-control-nested-radius` (inner = outer − gap).

**Knobs** (on `.ui-editor`): `--ui-editor-min-height`, `--ui-editor-max-height` (448px; then the text scrolls, the toolbar stays), `--ui-editor-tool-size`.

**Touch:** under `pointer: coarse` tools grow to the md control height (36px); the toolbar scrolls sideways when it doesn't fit (scrollbar hidden). Below 48rem the editable text is floored at 16px by `text-entry.css` (it targets `[contenteditable]`), so iOS doesn't zoom on focus. Double-tap zoom is already off kit-wide (`touch-action: manipulation`).

## Extending

- More Tiptap extensions (tables, task lists, mentions, images): add them in `editorExtensions` and add their tools to `editor.ts`. Keep their rendered HTML class-less where prose should style it, or give their classes their own rule in `prose.css`.
- Tiptap's extensions are `@tiptap/*` packages; install with pnpm (the 15-day release age applies).
