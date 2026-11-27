# Code block

`src/components/UiCodeBlock.vue` is a read-only `<pre><code>` with syntax highlighting, line numbers, highlighted lines and a copy button. Highlighting is static: `src/components/code.ts` parses the code with CodeMirror's language parsers and maps the syntax tree through our own `tagHighlighter` into plain `<span class="ui-code-…">` runs. **No editor is loaded**, so the output is ordinary markup that renders on the server and selects like text. CSS: `src/css/components/code.css`.

```vue
<UiCodeBlock :code="source" language="ts" filename="initials.ts" :highlight="[2, 3]" />
<UiCodeBlock :code="command" wrap :line-numbers="false" />
<UiCodeBlock :code="snippet" language="css" bare />
```

| Prop | Values | Default |
| --- | --- | --- |
| `code` | the source text (a trailing newline is ignored) | |
| `language` | `javascript`/`js`, `typescript`/`ts`, `jsx`, `tsx`, `css`, `html`, `vue` (parsed as HTML, with `<script>` and `<style>` as JS/TS and CSS), `json`, `text` | `text` |
| `filename` | header caption; falls back to the language | |
| `lineNumbers` | a gutter of line numbers (not selectable, hidden from screen readers) | `true` |
| `highlight` | 1-based line numbers to mark (accent tint and a left bar) | `[]` |
| `wrap` | wrap long lines instead of scrolling sideways | `false` |
| `copyable` | a copy button in the header, named by its `UiTooltip`: a check and "Copied" for 1.5s (the tooltip stays open on press and slides to "Copied", resizing to fit) | `true` |
| `bare` | no header | `false` |

**Copying:** uses the async clipboard, falling back to a selected hidden textarea with `execCommand("copy")` where that's refused (no permission, an insecure origin, embedded browsers).

**Colours:** semantic tokens in `semantic.css`, each a hue's 800 stop (the text role), on `--ui-code-bg` (the muted surface). Every pair is in `pnpm check:contrast`, and all pass AA in both themes.

| Token | Stop | Covers |
| --- | --- | --- |
| `--ui-code-keyword` | rose-800 | keywords (control, module, operator keywords) |
| `--ui-code-string` | lime-800 | strings, regexps, escapes |
| `--ui-code-literal` | yellow-800 | numbers, booleans, null, atoms, units |
| `--ui-code-function` | blue-800 | function and method names, macros |
| `--ui-code-type` | cyan-800 | types, classes, namespaces, HTML tag names |
| `--ui-code-property` | text | properties, attributes |
| `--ui-code-comment` | text-muted (italic) | comments |
| `--ui-code-punctuation` | text-muted | operators, punctuation, brackets |

**Adding a language:** install its `@codemirror/lang-*` package (ask first), add its parser to `parsers` in `code.ts`, and add the name to `codeLanguages`. Tags the highlighter doesn't map stay plain text.

**Look:** a bordered card on the muted surface, with Geist Mono at body-2 size and 20px lines. The header carries the caption and the copy button. The `<pre>` scrolls both ways past `--ui-code-max-height` and is focusable, so it can scroll by keyboard. Highlighted rows run the full width of the widest line.

**Hooks:** `.ui-code` (`[data-line-numbers]`, `[data-wrap]`, `[data-language]`), `.ui-code-header`, `.ui-code-caption`, `.ui-code-copy` (`[data-copied]`), `.ui-code-pre`, `.ui-code-line` (`[data-highlighted]`), `.ui-code-gutter`, `.ui-code-text` and `.ui-code-{keyword,string,literal,function,type,property,comment,punctuation,invalid}`. Knobs: `--ui-code-max-height`, `--ui-code-font-size`, `--ui-code-line-height` and `--ui-code-inset`.


## In prose

Plain elements inside [`.ui-prose`](prose.md) share this component's rules: the prose selectors are listed beside this component's own in its CSS file, so change them together.
