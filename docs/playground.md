# Playground

`pnpm dev` opens a pseudo-infinite canvas with every kit section laid out on it, like Figma sections.

## Controls

| Input | Action |
| --- | --- |
| Trackpad scroll / mouse wheel | Pan |
| Pinch, or Ctrl/Cmd + wheel | Zoom toward the cursor |
| Drag on empty canvas | Pan |
| `Shift+1` | Zoom to fit |
| `Shift+0` | Zoom to 100% |
| `=` / `-` | Zoom in / out |

The toolbar has the same zoom controls and the light/dark switch. Zoom is clamped to 10–400%.

## Structure

| File | Role |
| --- | --- |
| `canvas/CanvasViewport.vue` | Panzoom setup, input handling, provides the `CanvasController` |
| `canvas/controller.ts` | `CanvasController` type, `useCanvas()` for overlays |
| `canvas/CanvasSection.vue` | Framed section at fixed world coordinates; title stays a constant screen size |
| `canvas/CanvasToolbar.vue` | Zoom + theme overlay |
| `sections.ts` | Registry: id, title, x, y, content component |
| `sections/*Section.vue` | Section content |
| `VariantGrid.vue` | Every size × variant from a component's meta |

## Adding a section

1. Create `sections/<Name>Section.vue`. For a component, render `<VariantGrid :component="Ui<Name>" :meta="<name>Meta" />` and any state demos below it.
2. Add an entry to `sections.ts` with world coordinates that don't overlap existing sections.

## Notes

- World coordinates: Panzoom's transform is `scale(s) translate(x, y)` with origin `0 0`, so `screen = s * (world + translate)`.
- `.canvas-no-pan` on an element (or ancestor) stops drags there from panning, so components stay interactive.
- The dot grid is a CSS background driven by `--canvas-scale`, `--canvas-x`, `--canvas-y`.
