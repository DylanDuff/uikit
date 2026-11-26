/*
 * Copies the Geist variable fonts (and their OFL licence) from the `geist`
 * package into src/fonts/geist/, where src/css/base/fonts.css loads them
 * with relative URLs. `geist` blocks deep imports via its exports map, so
 * bundlers can't reference node_modules directly. Run `pnpm fonts` after
 * upgrading `geist`.
 */
import { copyFileSync, mkdirSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const source = resolve(root, "node_modules/geist")
const target = resolve(root, "src/fonts/geist")

const files = {
  "dist/fonts/geist-sans/Geist-Variable.woff2": "Geist-Variable.woff2",
  "dist/fonts/geist-serif/GeistSerifVF.woff2": "GeistSerif-Variable.woff2",
  "dist/fonts/geist-mono/GeistMono-Variable.woff2": "GeistMono-Variable.woff2",
  "LICENSE.txt": "LICENSE.txt",
}

mkdirSync(target, { recursive: true })
for (const [from, to] of Object.entries(files)) {
  copyFileSync(resolve(source, from), resolve(target, to))
  console.log(`Copied ${to}`)
}
