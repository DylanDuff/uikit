import { cssLanguage } from "@codemirror/lang-css"
import { htmlLanguage } from "@codemirror/lang-html"
import { javascriptLanguage, jsxLanguage, tsxLanguage, typescriptLanguage } from "@codemirror/lang-javascript"
import { jsonLanguage } from "@codemirror/lang-json"
import { highlightCode, tagHighlighter, tags as t } from "@lezer/highlight"

/*
 * Static syntax highlighting for code blocks: CodeMirror's language parsers
 * (no editor) produce a syntax tree, and our highlighter maps its tags onto
 * a few kit classes, coloured by the --ui-code-* tokens (code.css). The
 * result is plain text runs per line, rendered as ordinary markup.
 */

export const codeLanguages = ["javascript", "typescript", "jsx", "tsx", "css", "html", "vue", "json", "text"] as const
export type CodeLanguage = (typeof codeLanguages)[number] | "js" | "ts"

const parsers = {
  javascript: javascriptLanguage.parser,
  js: javascriptLanguage.parser,
  typescript: typescriptLanguage.parser,
  ts: typescriptLanguage.parser,
  jsx: jsxLanguage.parser,
  tsx: tsxLanguage.parser,
  css: cssLanguage.parser,
  // HTML parses its <script> and <style> as JS and CSS; close enough for Vue SFCs.
  html: htmlLanguage.parser,
  vue: htmlLanguage.parser,
  json: jsonLanguage.parser,
}

/** Syntax tags → kit classes. Parent tags cover their children (keyword covers controlKeyword…). */
const highlighter = tagHighlighter([
  { tag: t.keyword, class: "ui-code-keyword" },
  { tag: [t.string, t.special(t.string), t.regexp, t.escape], class: "ui-code-string" },
  { tag: [t.number, t.bool, t.null, t.atom, t.unit], class: "ui-code-literal" },
  { tag: [t.function(t.variableName), t.function(t.propertyName), t.macroName], class: "ui-code-function" },
  { tag: [t.typeName, t.className, t.namespace, t.tagName], class: "ui-code-type" },
  { tag: [t.propertyName, t.attributeName], class: "ui-code-property" },
  { tag: t.comment, class: "ui-code-comment" },
  { tag: [t.operator, t.punctuation, t.angleBracket], class: "ui-code-punctuation" },
  { tag: t.invalid, class: "ui-code-invalid" },
])

export interface CodeRun {
  text: string
  /** Space-separated kit classes, or "" for plain text. */
  classes: string
}

/** The code as lines of highlighted runs (plain runs for "text" or an unknown language). */
export function highlightLines(code: string, language: CodeLanguage = "text"): CodeRun[][] {
  const source = code.replace(/\n$/, "")
  const parser = parsers[language as keyof typeof parsers]
  if (!parser) {
    return source.split("\n").map((line) => [{ text: line, classes: "" }])
  }
  const lines: CodeRun[][] = [[]]
  highlightCode(
    source,
    parser.parse(source),
    highlighter,
    (text, classes) => lines.at(-1)!.push({ text, classes }),
    () => lines.push([])
  )
  return lines
}
