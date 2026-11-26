import { fileURLToPath } from "node:url"
import vue from "@vitejs/plugin-vue"
import { defineConfig } from "vite"

// The playground is a local preview of the kit, not a build of the kit itself.
export default defineConfig({
  root: fileURLToPath(new URL("./playground", import.meta.url)),
  plugins: [vue()],
  resolve: {
    alias: {
      "@uikit": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  build: {
    // Browsers with native light-dark(). Older targets make the minifier
    // polyfill it with variables resolved at :root, which breaks themes
    // pinned on a subtree ([data-theme] below the root).
    cssTarget: ["chrome123", "edge123", "firefox120", "safari17.5"],
    outDir: fileURLToPath(new URL("./dist/playground", import.meta.url)),
    emptyOutDir: true,
  },
})
