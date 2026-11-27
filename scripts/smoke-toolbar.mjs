/*
 * Smoke test: the playground's toolbar controls respond to clicks (zoom,
 * theme, page list, primary colour). Every one sits inside a UiTooltip,
 * whose trigger merging once broke UiButton clicks, so this guards that.
 *
 * Run `pnpm build` first, then `pnpm smoke` (serving and Playwright:
 * lib/playground.mjs).
 */
import { openPlayground } from "./lib/playground.mjs"

const playground = await openPlayground("smoke test")
const page = await playground.browser.newPage({ viewport: { width: 1600, height: 1000 } })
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

await playground.close()
if (failures.length) {
  console.error(`\n✗ ${failures.length} toolbar control(s) didn't respond`)
  process.exit(1)
}
console.log("\n✓ all toolbar controls respond")
