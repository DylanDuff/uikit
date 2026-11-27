import { nextTick, type Ref } from "vue"
import { useCanvas, type CanvasCamera } from "./controller"

// One canvas per playground, so one memory of each page's camera.
const cameras = new Map<string, CanvasCamera>()

/**
 * Moving between canvas pages, shared by the page list and the search
 * palette. Each page keeps its own camera: leaving a page saves the view,
 * returning restores it, and a first visit fits the page. `page` is the
 * current page id (App.vue owns it; the URL hash follows it).
 */
export function usePageNavigation(page: Ref<string>) {
  const canvas = useCanvas()

  /** Switch pages and wait for the new page's sections to render. False if already there. */
  async function enter(id: string) {
    if (id === page.value) {
      return false
    }
    cameras.set(page.value, canvas.camera())
    page.value = id
    await nextTick()
    return true
  }

  async function showPage(id: string) {
    if (await enter(id)) {
      const saved = cameras.get(id)
      saved ? canvas.setCamera(saved) : canvas.fit(false)
    }
  }

  /**
   * Centre a section and spotlight it. On the current page the camera
   * glides there; from another page it cuts, since everything around it
   * changes anyway.
   */
  async function showSection(pageId: string, sectionId: string) {
    const moved = await enter(pageId)
    canvas.focusSection(sectionId, !moved)
  }

  return { showPage, showSection }
}
