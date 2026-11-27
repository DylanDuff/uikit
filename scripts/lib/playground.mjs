/*
 * Shared by the Playwright scripts (smoke, perf): serve the built
 * playground (dist/playground, so run `pnpm build` first) on a free local
 * port and launch Chromium. Playwright isn't a dependency: whichever
 * `playwright` resolves is used (a global install works with
 * NODE_PATH=$(npm root -g)).
 */
import { createServer } from "node:http"
import { readFile } from "node:fs/promises"
import { createRequire } from "node:module"
import { dirname, extname, join, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../../dist/playground")
const types = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" }

/** Chromium from whichever Playwright resolves, or exit with a hint. */
function loadChromium(purpose) {
  try {
    // require, not import: it honours NODE_PATH, so a global install resolves.
    return createRequire(import.meta.url)("playwright").chromium
  } catch {
    console.error(`Playwright isn't installed: install it (globally is fine) to run the ${purpose}.`)
    process.exit(1)
  }
}

/** Serve dist/playground and launch Chromium; `close()` stops both. */
export async function openPlayground(purpose) {
  const chromium = loadChromium(purpose)
  const server = createServer(async (request, response) => {
    const path = new URL(request.url, "http://localhost").pathname
    try {
      const body = await readFile(join(root, path === "/" ? "index.html" : path))
      response.writeHead(200, { "content-type": types[extname(path)] ?? "text/html" }).end(body)
    } catch {
      response.writeHead(404).end()
    }
  }).listen(0)
  const { port } = server.address()
  const browser = await chromium.launch()
  return {
    browser,
    url: (hash) => `http://localhost:${port}/#${hash}`,
    async close() {
      await browser.close()
      server.close()
    },
  }
}
