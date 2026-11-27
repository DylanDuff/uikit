<script setup lang="ts">
import { ref } from "vue"
import UiCommand from "@uikit/components/UiCommand.vue"
import UiCommandPalette from "@uikit/components/UiCommandPalette.vue"
import UiTokenInput, { type TokenTrigger } from "@uikit/components/UiTokenInput.vue"
import type { ListEntry } from "@uikit/components/options"
import type { TokenInputValue } from "@ui-sdk/vue/token-input"

/*
 * Token input and command palette: two components on the shared popup list
 * (popup.css, ListOption, PopupItemContent). The token field's @ / #
 * suggestions and the command list render the same items: icon, label,
 * description, shortcut.
 */
const triggers: TokenTrigger[] = [
  {
    char: "@",
    type: "file",
    title: "Files",
    items: [
      { value: "app/page.tsx", label: "page.tsx", description: "app", icon: "file" },
      { value: "app/layout.tsx", label: "layout.tsx", description: "app", icon: "file" },
      { value: "components/sidebar.tsx", label: "sidebar.tsx", description: "components", icon: "file" },
      { value: "components/composer.tsx", label: "composer.tsx", description: "components", icon: "file" },
      { value: "lib/auth.ts", label: "auth.ts", description: "lib", icon: "file" },
      { value: "ada", label: "Ada Lovelace", description: "person", icon: "user", keywords: ["people"] },
      { value: "grace", label: "Grace Hopper", description: "person", icon: "user", keywords: ["people"] },
    ],
  },
  {
    char: "/",
    type: "command",
    title: "Commands",
    boundary: "start",
    tone: "accent",
    items: [
      { value: "explain", label: "explain", description: "Explain the code", icon: "eye" },
      { value: "review", label: "review", description: "Review for bugs", icon: "shield" },
      { value: "edit", label: "edit", description: "Make a change", icon: "pencil" },
    ],
  },
  {
    char: "#",
    type: "issue",
    title: "Issues",
    emptyText: "No issues match",
    items: [
      { value: "142", label: "#142 Sidebar Flickers", description: "open" },
      { value: "137", label: "#137 Login Loops", description: "open" },
    ],
  },
]

const draft = ref<TokenInputValue>([
  "Review ",
  { type: "file", value: "components/sidebar.tsx", label: "sidebar.tsx" },
  " with ",
  { type: "file", value: "ada", label: "Ada Lovelace" },
])
const sent = ref("")

const commands: ListEntry[] = [
  {
    type: "group",
    label: "Suggestions",
    items: [
      { value: "new-file", label: "New File", icon: "plus", shortcut: "mod+alt+n" },
      { value: "search", label: "Search Files", icon: "search", description: "in project", shortcut: "mod+p" },
      { value: "profile", label: "Profile", icon: "user", keywords: ["account", "me"] },
    ],
  },
  { type: "separator" },
  {
    type: "group",
    label: "Preferences",
    items: [
      { value: "light", label: "Light Theme", icon: "sun", keywords: ["appearance"] },
      { value: "dark", label: "Dark Theme", icon: "moon", keywords: ["appearance"] },
      { value: "settings", label: "Settings", icon: "sliders", shortcut: "mod+," },
      { value: "keys", label: "API Keys", icon: "key", disabled: true },
    ],
  },
]
const ran = ref("")
</script>

<template>
  <div class="prompt-section">
    <div class="prompt-column">
      <code class="variant-grid-heading">token input</code>
      <UiTokenInput
        v-model:value="draft"
        :triggers="triggers"
        removable
        placeholder="Ask anything. Type @ to add a file, / for a command"
        description="@ files and people · / commands (at the start) · # issues"
        @submit="(value: TokenInputValue) => (sent = `Sent ${value.length} parts`)"
      >
        Message
      </UiTokenInput>
      <span class="prompt-log">{{ sent || "Enter sends · Shift+Enter adds a line" }}</span>
    </div>

    <div class="prompt-column">
      <code class="variant-grid-heading">command (inline)</code>
      <UiCommand :items="commands" data-static @action="(value: string) => (ran = `Ran ${value}`)" />
      <code class="variant-grid-heading">command palette</code>
      <UiCommandPalette :items="commands" shortcut="mod+j" @action="(value: string) => (ran = `Ran ${value} from the palette`)" />
      <span class="prompt-log">{{ ran || "Run a command, or press ⌘J / Ctrl+J (⌘K searches the playground)" }}</span>
    </div>
  </div>
</template>
