import { Extension, type ChainedCommands, type Editor } from "@tiptap/core"
import { Plugin, PluginKey } from "@tiptap/pm/state"
import { Decoration, DecorationSet } from "@tiptap/pm/view"
import StarterKit from "@tiptap/starter-kit"
import type { IconName } from "./icons"

/*
 * UiEditor's engine setup and its toolbar's commands, as data: each tool
 * says how to read its state from the editor and how to run it, so the
 * toolbar renders every group from these lists and keyboard shortcuts,
 * tooltips and menus stay in one place. The editing itself (selection,
 * marks, undo, paste) is Tiptap's (ProseMirror); see
 * docs/components/editor.md.
 */

/** A toolbar command: pressed when `active`, unavailable unless `can`. */
export interface EditorTool {
  value: string
  label: string
  icon: IconName
  /** Tiptap's own binding, shown in the tooltip ("mod+b"). */
  shortcut?: string
  active?: (editor: Editor) => boolean
  can?: (editor: Editor) => boolean
  run: (chain: ChainedCommands) => ChainedCommands
}

/** Inline marks: a multiple-choice toggle group. */
export const markTools: EditorTool[] = [
  {
    value: "bold",
    label: "Bold",
    icon: "bold",
    shortcut: "mod+b",
    active: (editor) => editor.isActive("bold"),
    run: (chain) => chain.toggleBold(),
  },
  {
    value: "italic",
    label: "Italic",
    icon: "italic",
    shortcut: "mod+i",
    active: (editor) => editor.isActive("italic"),
    run: (chain) => chain.toggleItalic(),
  },
  {
    value: "underline",
    label: "Underline",
    icon: "underline",
    shortcut: "mod+u",
    active: (editor) => editor.isActive("underline"),
    run: (chain) => chain.toggleUnderline(),
  },
  {
    value: "strike",
    label: "Strikethrough",
    icon: "strikethrough",
    shortcut: "mod+shift+s",
    active: (editor) => editor.isActive("strike"),
    run: (chain) => chain.toggleStrike(),
  },
  {
    value: "code",
    label: "Inline code",
    icon: "code",
    shortcut: "mod+e",
    active: (editor) => editor.isActive("code"),
    run: (chain) => chain.toggleCode(),
  },
]

/** Block wrappers: a single-choice toggle group (pressing the pressed one unwraps). */
export const wrapTools: EditorTool[] = [
  {
    value: "bulletList",
    label: "Bulleted list",
    icon: "list-bullet",
    shortcut: "mod+shift+8",
    active: (editor) => editor.isActive("bulletList"),
    run: (chain) => chain.toggleBulletList(),
  },
  {
    value: "orderedList",
    label: "Numbered list",
    icon: "list-numbered",
    shortcut: "mod+shift+7",
    active: (editor) => editor.isActive("orderedList"),
    run: (chain) => chain.toggleOrderedList(),
  },
  {
    value: "blockquote",
    label: "Quote",
    icon: "quote",
    shortcut: "mod+shift+b",
    active: (editor) => editor.isActive("blockquote"),
    run: (chain) => chain.toggleBlockquote(),
  },
]

/** Undo and redo: plain buttons, off while there's nothing to step to. */
export const historyTools: EditorTool[] = [
  {
    value: "undo",
    label: "Undo",
    icon: "undo",
    shortcut: "mod+z",
    can: (editor) => editor.can().undo(),
    run: (chain) => chain.undo(),
  },
  {
    value: "redo",
    label: "Redo",
    icon: "redo",
    shortcut: "mod+shift+z",
    can: (editor) => editor.can().redo(),
    run: (chain) => chain.redo(),
  },
]

/** The heading levels the editor allows (and the block menu offers). */
const headingLevels = [1, 2, 3] as const

/** What the text block menu can turn the current block into. */
export const blockTools: EditorTool[] = [
  {
    value: "paragraph",
    label: "Text",
    icon: "text",
    shortcut: "mod+alt+0",
    active: (editor) => editor.isActive("paragraph"),
    run: (chain) => chain.setParagraph(),
  },
  ...headingLevels.map(
    (level): EditorTool => ({
      value: `heading${level}`,
      label: `Heading ${level}`,
      icon: "text",
      shortcut: `mod+alt+${level}`,
      active: (editor) => editor.isActive("heading", { level }),
      run: (chain) => chain.setHeading({ level }),
    })
  ),
  {
    value: "codeBlock",
    label: "Code block",
    icon: "code-block",
    shortcut: "mod+alt+c",
    active: (editor) => editor.isActive("codeBlock"),
    run: (chain) => chain.setCodeBlock(),
  },
]

/** Runs a tool on the editor, giving focus (and the selection) back to the text first. */
export const runTool = (editor: Editor, tool: EditorTool) => tool.run(editor.chain().focus()).run()

/** The values of the tools in `tools` that are active at the selection. */
export const activeValues = (editor: Editor, tools: EditorTool[]) =>
  tools.filter((tool) => tool.active?.(editor)).map((tool) => tool.value)

/** The innermost text block type at the selection (falls back to the first, Text). */
export const activeBlock = (editor: Editor) => blockTools.find((tool) => tool.active?.(editor)) ?? blockTools[0]

/** A URL as typed into the link field: trimmed, given https:// when it has no scheme or path prefix. */
export function normalizeUrl(input: string) {
  const url = input.trim()
  if (!url || /^([a-z][a-z\d+.-]*:|\/|#|\?)/i.test(url)) {
    return url
  }
  return `https://${url}`
}

const placeholderKey = new PluginKey("ui-editor-placeholder")

/*
 * The empty-editor hint, as attributes rather than Tiptap's Placeholder
 * classes: prose styles only class-less elements, so a class on the
 * empty paragraph would drop its prose look. The first block gets
 * [data-placeholder] (its text, drawn by editor.css) while the document
 * is a single empty text block.
 */
const Placeholder = Extension.create<{ text: () => string }>({
  name: "uiPlaceholder",
  addOptions: () => ({ text: () => "" }),
  addProseMirrorPlugins() {
    const { text } = this.options
    return [
      new Plugin({
        key: placeholderKey,
        props: {
          decorations: ({ doc }) => {
            const first = doc.firstChild
            const empty = doc.childCount === 1 && first?.isTextblock && first.content.size === 0
            if (!empty || !text()) {
              return null
            }
            return DecorationSet.create(doc, [Decoration.node(0, first.nodeSize, { "data-placeholder": text() })])
          },
        },
      }),
    ]
  },
})

/**
 * The editor's extensions: Tiptap's StarterKit (paragraphs, headings 1 to
 * 3, lists, quote, code, marks, links, undo) plus the attribute
 * placeholder. `placeholder` is read on every render, so it can change.
 * `onLinkShortcut` runs on mod+k, to open the toolbar's link editor.
 */
export function editorExtensions(options: { placeholder: () => string; onLinkShortcut: () => boolean }) {
  return [
    StarterKit.configure({
      heading: { levels: [...headingLevels] },
      link: {
        openOnClick: false,
        autolink: true,
        defaultProtocol: "https",
        HTMLAttributes: { rel: "noopener noreferrer nofollow", target: null },
      },
    }),
    Placeholder.configure({ text: options.placeholder }),
    Extension.create({
      name: "uiLinkShortcut",
      addKeyboardShortcuts: () => ({ "Mod-k": options.onLinkShortcut }),
    }),
  ]
}
