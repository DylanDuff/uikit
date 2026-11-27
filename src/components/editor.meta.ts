import { defineMeta } from "./meta"

const article = [
  "<h2>Release notes</h2>",
  "<p>The editor keeps <strong>bold</strong>, <em>italic</em>, <u>underline</u>, <s>strikethrough</s> and <code>inline code</code>, plus <a href=\"https://example.com\">links</a>.</p>",
  "<ul><li><p>Bulleted lists</p></li><li><p>Numbered lists</p></li></ul>",
  "<blockquote><p>Quotes sit in their own block.</p></blockquote>",
].join("")

export const editorMeta = defineMeta({
  name: "editor",
  label: "Release notes",
  variants: ["outline", "filled"],
  sizes: ["sm", "md", "lg"],
  defaults: { variant: "outline", size: "md" },
  states: {
    empty: { props: { placeholder: "Write something…" } },
    filled: { props: { defaultValue: article } },
    "with description": {
      props: { placeholder: "Write something…", description: "Markdown shortcuts work too: # for a heading, - for a list." },
    },
    "no toolbar": { props: { defaultValue: article, toolbar: false } },
    disabled: { props: { defaultValue: article, disabled: true } },
    "read only": { props: { defaultValue: article, readOnly: true } },
    invalid: { props: { defaultValue: "<p>Hi</p>", invalid: true, error: "Write at least a sentence." } },
  },
})

export type EditorVariant = (typeof editorMeta.variants)[number]
export type EditorSize = (typeof editorMeta.sizes)[number]
