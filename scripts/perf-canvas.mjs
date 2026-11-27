/*
 * Perf guard: moving the canvas must stay cheap on every page and theme.
 * For each one it pans and zooms the camera frame by frame and records,
 * from a Chromium trace, how many elements each frame restyled, how much
 * was repainted, and how many compositor layers the page holds. The
 * budgets below catch the regressions that have made dragging lag:
 *
 *   restyle  an inherited custom property set on an ancestor of the world
 *            restyled all ~5,500 elements every frame;
 *   layers   3D transforms in the date wheel gave ~1,000 GPU layers;
 *   grid     the dot grid repainted (and re-rastered) the whole screen per pan.
 *
 * Counts, not milliseconds, so results don't depend on the machine. Run
 * `pnpm build` first, then `pnpm perf` (`--pages=inputs,icons`,
 * `--themes=light` to narrow it). See docs/playground.md (Performance).
 */
import { readFile } from "node:fs/promises"
import { openPlayground } from "./lib/playground.mjs"

const budgets = {
  /** Elements restyled per pan frame, on average. */
  panRestyle: 100,
  /** The largest single restyle in a pan: its start and end toggle [data-moving]. */
  panRestyleMax: 1500,
  /** Elements restyled per zoom frame, on average: section headers, popups. */
  zoomRestyle: 200,
  /** Compositor layers on the page. */
  layers: 250,
  /** Pan frames that repaint the dot grid (it should only slide). */
  gridPaints: 0,
}

const option = (name, fallback) =>
  process.argv.find((arg) => arg.startsWith(`--${name}=`))?.split("=")[1].split(",") ?? fallback
const pageSource = await readFile(new URL("../playground/pages.ts", import.meta.url), "utf8")
const pages = option("pages", [...pageSource.matchAll(/^ {4}id: "([\w-]+)"/gm)].map((match) => match[1]))
const themes = option("themes", ["light", "dark", "glass"])
const frames = 30

const playground = await openPlayground("perf check")
const browser = playground.browser

/** Average per driven frame (a frame can restyle more than once). */
const perFrame = (values) => Math.round(values.reduce((sum, value) => sum + value, 0) / frames)

/** Drive the camera for `frames` animation frames, one wheel event per frame, and trace it. */
async function traceCamera(page, zoom) {
  await browser.startTracing(page, { categories: ["devtools.timeline"] })
  await page.evaluate(
    async ({ zoom, frames }) => {
      const stage = document.querySelector(".canvas-stage")
      const { left, top, width, height } = stage.getBoundingClientRect()
      console.timeStamp("camera-start")
      for (let frame = 0; frame < frames; frame++) {
        await new Promise((resolve) => requestAnimationFrame(resolve))
        const swing = Math.sin((frame / frames) * Math.PI * 2)
        stage.dispatchEvent(
          new WheelEvent("wheel", {
            clientX: left + width / 2,
            clientY: top + height / 2,
            deltaX: zoom ? 0 : swing * 40,
            deltaY: zoom ? swing * 8 : 25,
            ctrlKey: zoom,
            bubbles: true,
            cancelable: true,
          })
        )
      }
      await new Promise((resolve) => requestAnimationFrame(resolve))
      console.timeStamp("camera-end")
      // Let the camera rest so the [data-moving] toggle-off lands in the trace.
      await new Promise((resolve) => setTimeout(resolve, 400))
      console.timeStamp("rest-end")
    },
    { zoom, frames }
  )
  const events = JSON.parse(await browser.stopTracing()).traceEvents
  const stamp = (name) => events.find((event) => event.name === "TimeStamp" && event.args?.data?.message === name)?.ts
  const between = (start, end) => events.filter((event) => event.ts >= stamp(start) && event.ts <= stamp(end))
  // Moving: the frames that drove the camera. Settling: the rest after,
  // which only has to toggle [data-moving] off once.
  return { moving: between("camera-start", "camera-end"), settling: between("camera-end", "rest-end") }
}

/** Elements each style recalc touched. */
const restyled = (events) =>
  events.filter((event) => event.name === "UpdateLayoutTree" && event.args?.elementCount).map((event) => event.args.elementCount)

async function layerCount(page) {
  const cdp = await page.context().newCDPSession(page)
  let layers = []
  cdp.on("LayerTree.layerTreeDidChange", (event) => {
    layers = event.layers ?? layers
  })
  await cdp.send("LayerTree.enable")
  // Nudge the camera so the layer tree reports.
  await page.evaluate(() =>
    document.querySelector(".canvas-stage").dispatchEvent(new WheelEvent("wheel", { deltaY: 1, bubbles: true, cancelable: true }))
  )
  await page.waitForTimeout(500)
  await cdp.detach()
  return layers.length
}

/** The dot grid's backend node id (it matches Paint events), or undefined when hidden (glass). */
async function gridNode(page) {
  if (!(await page.$eval(".canvas-grid", (grid) => getComputedStyle(grid).display !== "none"))) {
    return undefined
  }
  const cdp = await page.context().newCDPSession(page)
  const { root } = await cdp.send("DOM.getDocument")
  const { nodeId } = await cdp.send("DOM.querySelector", { nodeId: root.nodeId, selector: ".canvas-grid" })
  const { node } = await cdp.send("DOM.describeNode", { nodeId })
  await cdp.detach()
  return node.backendNodeId
}

const failures = []
const rows = []
for (const theme of themes) {
  for (const id of pages) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
    // The glass photo is remote; the check doesn't need it.
    await page.route("https://images.unsplash.com/**", (route) => route.abort())
    await page.goto(playground.url(id))
    await page.waitForSelector(".canvas-section")
    if (theme !== "light") {
      await page.getByRole("button", { name: new RegExp(`^${theme}$`, "i") }).click()
    }
    await page.waitForTimeout(800)

    const grid = await gridNode(page)
    const pan = await traceCamera(page, false)
    const zoom = await traceCamera(page, true)
    const panRestyles = restyled(pan.moving)
    const gridPaints = pan.moving.filter((event) => event.name === "Paint" && grid && event.args?.data?.nodeId === grid).length
    const row = {
      page: id,
      theme,
      panRestyle: perFrame(panRestyles),
      panRestyleMax: Math.max(0, ...panRestyles, ...restyled(pan.settling)),
      zoomRestyle: perFrame(restyled(zoom.moving)),
      layers: await layerCount(page),
      gridPaints,
    }
    rows.push(row)
    for (const [metric, budget] of Object.entries(budgets)) {
      if (row[metric] > budget) {
        failures.push(`${id} (${theme}): ${metric} ${row[metric]} > ${budget}`)
      }
    }
    await page.close()
  }
}
await playground.close()

console.table(rows)
if (failures.length) {
  console.error(`\n✗ over budget:\n  ${failures.join("\n  ")}`)
  process.exit(1)
}
console.log("\n✓ canvas moves within budget on every page and theme")
