/*
 * Smoke test: the playground's toolbar controls respond to clicks (zoom,
 * theme, page list, primary colour), ⌘K / Ctrl+K searches, and on a
 * phone the page menu's Search row opens search. Every one sits inside a UiTooltip,
 * whose trigger merging once broke UiButton clicks, so this guards that.
 *
 * Run `pnpm build` first, then `pnpm smoke` (serving and Playwright:
 * lib/playground.mjs).
 */
import { openPlayground } from "./lib/playground.mjs"

const playground = await openPlayground("smoke test")
const browser = playground.browser
const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } })
await page.goto(playground.url("blocks"))
await page.waitForSelector(".canvas-world", { state: "attached" })
await page.waitForTimeout(500)

const failures = []
async function expectChange(label, read, act) {
  const before = await read()
  await act()
  await page.waitForTimeout(400)
  const after = await read()
  console.log(`${after !== before ? "✓" : "✗"} ${label}`)
  if (after === before) {
    failures.push(label)
  }
}

const camera = () => page.$eval(".canvas-world", (world) => world.style.transform)
await expectChange("zoom in", camera, () => page.getByRole("button", { name: "Zoom in" }).click())
await expectChange("zoom to 100%", camera, () => page.getByRole("button", { name: "Zoom to 100%" }).click())
await expectChange("zoom out", camera, () => page.getByRole("button", { name: "Zoom out" }).click())
await expectChange(
  "theme switch",
  () => page.evaluate(() => document.documentElement.dataset.theme),
  () => page.getByRole("button", { name: "Dark" }).click()
)
await expectChange(
  "page list",
  () => page.evaluate(() => location.hash),
  () => page.getByRole("button", { name: "Charts" }).click()
)
const inkwell = page.locator(".inkwells .ui-inkwell").nth(3)
await expectChange("primary colour", () => inkwell.getAttribute("aria-checked"), () => inkwell.click())

const paletteOpen = () => page.locator(".ui-command-dialog").isVisible()
async function closePalette() {
  await page.keyboard.press("Escape")
  await page.keyboard.press("Escape")
  await page.waitForTimeout(200)
}
await expectChange("search shortcut", paletteOpen, () => page.keyboard.press("ControlOrMeta+k"))
await expectChange(
  "search jumps to a section",
  () => page.evaluate(() => location.hash),
  async () => {
    await page.keyboard.type("button")
    await page.waitForTimeout(200)
    await page.keyboard.press("Enter")
  }
)

await closePalette()

// Phones have no ⌘K: the collapsed page menu ends in a Search row.
await page.setViewportSize({ width: 390, height: 844 })
await page.waitForTimeout(300)
await page.getByRole("button", { name: "Pages" }).click()
await expectChange("phone search row", paletteOpen, () => page.getByRole("button", { name: "Search", exact: true }).click())

await playground.close()
if (failures.length) {
  console.error(`\n✗ ${failures.length} toolbar control(s) didn't respond`)
  process.exit(1)
}
console.log("\n✓ all toolbar controls respond")
