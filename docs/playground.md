# Playground

`pnpm dev` opens a pseudo-infinite canvas with every kit section laid out on it, like Figma sections.

## Controls

| Input | Action |
| --- | --- |
| Trackpad scroll / mouse wheel | Pan |
| Pinch, or Ctrl/Cmd + wheel | Zoom toward the cursor |
| Drag on empty canvas (mouse, or one finger) | Pan |
| Two-finger pinch (touch, anywhere, even over a section) | Zoom around the fingers and pan with them |
| `⌘K` / `Ctrl+K` | Search pages and components (see [Search](#search)) |
| `Shift+1` | Zoom to fit |
| `Shift+0` | Zoom to 100% |
| `=` / `-` | Zoom in / out |

The page list floats top-left as a vertical list, each page with a leading icon (`icon` on its `pages.ts` entry): Foundations / Inputs / Blocks / Charts / Layouts / Icons (the current page is in the URL hash, and each page remembers its own zoom and position). Two more floating toolbars, icon-only (the kit's `UiIcon` set from `src/components/icons.ts`, each named by its `UiTooltip`, with keyboard shortcuts on the zoom controls): zoom controls bottom-right (out, percentage which resets to 100%, in, fit), and the theme switch bottom-left (light, dark, glass; see [Glass backdrop](#glass-backdrop)). Bottom-centre, the primary colour inkwells: one swatch per palette hue (its 600 solid); picking one points the accent aliases at that hue, so every showcased component's primary colour follows it (see [Accent source](#accent-source)). Toolbars use `md` buttons (36px, body text, icons follow), `lg` inkwells and sit `space-4` from the edges: the closest scale steps to the old `sm` toolbars at 125%. Zoom is clamped to 10–400%; zoom-to-fit stops at 40% on wide screens (text stays legible) and goes down to 10% on phones so a whole page fits. Below 40% section headers shrink with the canvas rather than staying screen-size, and the dot grid doubles its spacing whenever dots would sit closer than 12 screen px.

## Search

`⌘K` / `Ctrl+K` anywhere opens the kit's [command palette](components/command.md) over an index of the whole canvas (`search/`). There's no search button on the canvas (`:trigger="false"`); phones, which have no shortcut, get a **Search** row at the end of the collapsed page menu (`.canvas-pages-search`), and both share the open state in `search/searchOpen.ts`.

- **Index** (`search/searchIndex.ts`): built from `pages.ts`, so a section is searchable as soon as it's placed. Each page is a group of its sections; a section also matches its id, its header picker names and, for component sections, its meta's variants. Values say what to do: `page:<page>`, `section:<page>/<section>`, and `browse:<page>` (a nested page).
- **Empty search:** **Recent** (the last five results opened, `search/recent.ts`, kept in `localStorage` when it's available), then **Pages**. Choosing a page opens a nested page in the palette: *Show <page>*, then its sections. The chevron in the search row, Backspace in the empty field or Escape goes back. Typing searches everything.
- **Preview** (wide screens; below 48rem the palette is the list alone): the highlighted section renders live, shrunk to fit and inert (`search/SectionPreview.vue`, header pickers at their first option), above its details: page, variants, sizes, picker options, states and a **Docs** link to its reference on GitHub (`docs` on its `pages.ts` entry; `componentSection` defaults it to `docs/components/<meta name>.md`). A page shows its outline. The preview follows the highlight 60ms behind, so holding an arrow key doesn't mount every section on the way.
- **Jumping** (`canvas/navigation.ts`, shared with the page list): a section on the current page glides into view with the `move` motion preset (`CanvasController.focusSection`, reduced motion jumps); one on another page switches page and cuts to it. Either way the section is framed up to 100% and spotlit: a focus-coloured ring that fades with the `pulse` preset (`[data-spotlight]`, sized in screen px).

The command palette demo on the Inputs page uses `⌘J` / `Ctrl+J`, so the two don't share a shortcut.

## Glass backdrop

Picking glass in the theme switch sets `data-theme="glass"` on the root (`theme.ts`) and covers the canvas with a photo from Unsplash, so the frosted sections have something to refract. The dot grid hides.

- **Photos:** a curated list in `backdrop/photos.ts` (each entry: the photo page slug, the `images.unsplash.com` image path, the photographer's name and username). They're hotlinked from `images.unsplash.com` with `auto=format&fit=crop&q=75&w=…` and a `srcset` from 1280 to 3200px, so each screen downloads only the width it needs. Colourful, soft subjects work best. To add one, copy those four fields from its Unsplash page.
- **Loading:** `backdrop/CanvasPhoto.vue` is mounted only while glass is on, so nothing loads in light or dark. It decodes the next photo off screen before swapping it in, then fades it in (`--ui-motion-reveal`); offline, the canvas keeps its plain background.
- **Credit and shuffle:** in glass the theme toolbar adds a shuffle button and "Photo by *name* on Unsplash" (`backdrop/PhotoCredit.vue`), linking the photo, the photographer and Unsplash with referral parameters, as Unsplash asks. Each visit starts on a random photo; shuffle never repeats the one on show.
- **Section titles** get a small frosted chip in glass, since bare text wouldn't read on a photo.

### Moving the camera in glass

Every canvas section is a pane with `backdrop-filter`, and re-filtering each pane's backdrop on every frame of a pan or zoom drops frames. So `CanvasViewport.vue` sets `[data-moving]` on `.canvas` on the first camera change and clears it once the camera has rested for 160ms; while it's set, glass sections and their title chips drop the blur and turn near-opaque (`playground.css`). Only the attribute toggles, once per gesture, and its rules name only those elements, so this restyles a few dozen elements, not the world (see *Camera changes must stay cheap* below). The toolbars and popups keep blurring: they're few and small.

## Layering

The toolbars live in `.canvas-overlay`, a grid over the canvas, outside `.canvas-stage`. The stage (`z-index: 0; isolation: isolate`) and the overlay (`z-index: 1`, promoted with `will-change: transform`) are separate stacking contexts, and the overlay has its own compositing layer. Without that, WebKit could paint composited content inside the transformed world (Panzoom's animated transform, scroll-area thumbs' `translate3d`, the site header's `backdrop-filter`) over the toolbars, or flicker against them while the canvas moved. Keep new floating UI inside the overlay and never give the world or stage a z-index above it.

## Phones

Below `40rem` (`narrowQuery` in `canvas/controller.ts`, mirrored by the media query in `playground.css`):

- The page list collapses to a `UiMenuToggle` beside the current page's name; picking a page closes it. The list ends in a **Search** row, since phones have no ⌘K.
- The theme switch moves top-right; the bottom row is the primary colours (scrolling sideways) and a compact zoom toolbar (percentage and fit; pinch replaces the step buttons, `.canvas-zoom-step`).
- Toolbars respect safe-area insets (`viewport-fit=cover` in `index.html`); the kit already turns off tap highlight and double-tap zoom page-wide (see [touch](touch.md)); the stage is `touch-action: none` and `html, body` have `overscroll-behavior: none`, so the page itself never scrolls, bounces or zooms. Safari's `gesture*` events are cancelled on the whole canvas.

To try it on a phone, open the dev server from the device over the LAN (Vite `--host`).

## Section states

A section whose registry entry lists `states` shows a dropdown in its header. Header dropdowns stay hidden until the pointer is over the section or focus is inside it (always visible on touch screens). Choosing one puts **every component in the section** into that state. The states come from the component's meta (`states` in `src/components/<name>.meta.ts`), each a `StatePreset`:

| Field | Effect |
| --- | --- |
| `props` | Props/attrs applied to every instance, e.g. `{ disabled: true }` |
| `asLink` | Render through the `#render` slot as an `<a>` |
| `press` | Click each instance once after mounting. With `props: { onClick: pendingForever }` this shows the real UI SDK pending state |

Instances remount on every state change, so leaving a pressed state (pending) resets cleanly. The first state listed is the resting one.

## Structure

| File | Role |
| --- | --- |
| `canvas/CanvasViewport.vue` | Panzoom setup (transform only, `noBind`), wheel / keyboard / Safari gesture input, provides the `CanvasController`. Renders `.canvas` > `.canvas-grid` (dot grid), `.canvas-stage` (Panzoom's parent) > `.canvas-world`, and `.canvas-overlay` (toolbar grid) beside the stage |
| `canvas/gestures.ts` | Pointer input: one-pointer drag pan from empty canvas, two-touch pinch zoom + pan from anywhere; sets `data-panning` on the stage (grabbing cursor) |
| `canvas/controller.ts` | `CanvasController` type, `useCanvas()` for overlays |
| `canvas/CanvasSection.vue` | Framed section at fixed world coordinates; header (title + state picker) stays a constant screen size |
| `canvas/sectionState.ts` | Section header controls: `controls: { name: options[] }` in `pages.ts` become dropdowns; read with `useSectionControl(name)` (`useSectionState()` = the component `state` control) |
| `OptionSwitcher.vue` | Segmented button group; with `icons`, icon-only (theme switch); with `icons` + `labelled`, the icon before the visible name; with `vertical`, a stacked full-width list (page list) |
| `OptionSelect.vue` | Label + chevron dropdown over a native `<select>` (section state picker) |
| `canvas/CanvasToolbar.vue` | Floating toolbar pill; `position` (`top-start`, `bottom-start`, `bottom-center`, `bottom-end`) names its cell in the overlay grid |
| `canvas/navigation.ts` | `usePageNavigation(page)`: `showPage` (each page keeps its camera) and `showSection` (switch page if needed, then `focusSection`) for the page list and search |
| `search/CanvasSearch.vue`, `SearchPreview.vue`, `SectionPreview.vue`, `searchIndex.ts`, `recent.ts`, `searchOpen.ts` | The ⌘K search palette (see [Search](#search)) |
| `canvas/CanvasZoomControls.vue` | Zoom buttons for the bottom-right toolbar |
| `pages.ts` | Pages (Foundations, Inputs, Blocks, Charts, Layouts, Icons), each with a page-list icon and its sections: id, title, x, y, content component, controls, docs |
| `canvas/CanvasPages.vue` | Page list (top-left, vertical; behind a menu toggle on phones); switches with `usePageNavigation`, which saves each page's camera when leaving and restores it on return, fitting on first visit |
| `sections/*Section.vue` | Section content |
| `sections/{Line,Area,Bar,Donut}ChartSection.vue`, `SparklineSection.vue`, `HeatmapSection.vue` | Charts page: each [chart](components/chart.md) with sample data from `charts/sampleData.ts` (deterministic). Pickers: line curve; area layout (stacked / overlapping) and curve; bar layout (grouped / stacked) and orientation. Sparklines sit in playground-only stat tiles (`.chart-stat`), bleeding over the tile's sides and bottom (border included below the line). Heatmap: a year of contributions; pickers set the hue (any chart slot, `chartHues`) and the first weekday |
| `sections/IconsSection.vue` | Icons page: every entry in `src/components/icons.ts` at 2x with its name; new icons appear automatically (see [icons](components/icon.md)) |
| Icons page, beside it | `componentSection`s for the animated SVGs: **Loading indicators** (`UiLoader`, [loader](components/loader.md)) and **Menu toggle** (`UiMenuToggle`, [menu toggle](components/menu-toggle.md)); click a toggle to see it animate. **Loader results** (`sections/LoaderResultsSection.vue`): the spinners resolving to success, warning and error, with Replay |
| `sections/ThemesSection.vue`, `ThemeSample.vue` | Foundations: the same card (input, segmented control, switch, buttons, chip) pinned to light, dark and glass with `[data-theme]`, each on its own theme's page; glass stands on the current backdrop photo |
| `sections/ThemeStage.vue` | A stage pinned to one theme (glass on the backdrop photo); used by Themes, Shadows and Scrollbars |
| `sections/ScrollbarsSection.vue` | Foundations: vertical, horizontal and two-axis `.ui-scrollbar` scrollers on a pinned theme, thumbs on hover or always shown |
| `theme.ts`, `ThemeSwitcher.vue` | The canvas theme (`pageTheme`, applied to the root) and its switch; in glass the switch adds the photo credit |
| `backdrop/photos.ts`, `CanvasPhoto.vue`, `PhotoCredit.vue` | The glass backdrop: photo list and URLs, the canvas photo, credit and shuffle |
| `sections/TypographySection.vue` | Every type style from `tokens.json` in the weight and typeface picked in the section dropdowns, with that face's effective tracking |
| `sections/ProseSection.vue`, `SampleArticle.vue` | Foundations page: the [prose](components/prose.md) layer on a full sample document (every styled element) on a page panel; pickers set the size and typeface. `SampleArticle` is shared: the Table of contents section spies on it at `sm` |
| `sections/SpacingSection.vue`, `RadiusSection.vue` | Scales from `tokens.json`, plus semantic roles measured live via `useMeasuredTokens.ts` |
| `sections/ShadowsSection.vue` | Every `--ui-shadow-*` level and role on a card, on a stage pinned to the picked theme (light, dark, glass over the backdrop photo) |
| `sections/EasingSection.vue`, `MotionPresetsSection.vue` | Motion from `tokens.json`: every easing and preset as a `motion/MotionSpecimen.vue` (curve graph with a dot riding it, ball on a rail; plays on mount, hover and replay). `motion/motion.ts` turns tokens into previews and drives replay; transitions use the real `--ui-ease-*` / `--ui-motion-*` tokens |
| `sections/PaletteSection.vue` | Neutral plus every hue in `tokens.json` as shade ramps (new hues appear automatically). Accent has no ramp of its own; the hue it references is tagged `accent` |
| `PaletteControls.vue` | Colour section editor, built from kit components (`UiSelect`, `UiSlider`, `UiButton`, `UiCodeBlock` for the copyable CSS): **Accent From** (which scale accent references) and the neutral tint knobs. Writes `:root` inline styles. Not persisted |
| `accent.ts` | The shared accent source: `accentHue` ref, `accentHues`, `accentDeclarations(hue)`; applies the `--ui-accent-*` overrides to `:root` |
| `AccentInkwells.vue` | Bottom-centre inkwell toolbar: the kit's `UiInkwellGroup` with `paletteInkwells`, bound to `accentHue` |
| `VariantGrid.vue` | Every size × variant from a component's meta, in the section's state |

## Accent source

`--ui-accent-{50…950}` (in `src/css/tokens/primitives.css`) are aliases of one hue scale, stop for stop; blue by default. The playground changes which scale they reference in one place, `accent.ts`, and two controls bind to it: the inkwell toolbar and the Colour section's **Accent From** select, so they always agree. Choosing blue removes the overrides (primitives.css is already blue). The Colour section's snippet lists the `--ui-accent-*` declarations to paste into a project when the source isn't blue.

Not every hue suits white text on its 600/700 solids: lime, yellow and cyan fall below 4.5:1 in light mode (about 3:1). `pnpm check:contrast` only checks the default (blue) accent.

## Adding a section

1. **Component:** add `componentSection("Name", UiName, nameMeta, x, y)` to the Inputs page (controls people use to enter or pick values) or the Blocks page (display pieces and composites: chips, avatars, tables, overlays…) in `pages.ts`. Page-level presets (app shells, site headers, menus) go on the Layouts page. It renders `VariantGrid` with the meta's states as a dropdown; no section file is needed.
2. **Anything else:** create `sections/<Name>Section.vue` and add an entry (`component`, optional `props`, `controls` and `docs`) to the right page.
3. Pick world coordinates that don't overlap existing sections.

## Notes

- World coordinates: Panzoom's transform is `scale(s) translate(x, y)` with origin `0 0`, so `screen = s * (world + translate)`.
- Keyboard focus on an off-screen control pans the canvas to centre it.
- The stage must never scroll: browsers scroll `overflow: hidden` containers to reveal a focused child, and restore that offset on reload. That once dragged the toolbar off-screen. `onStageScroll` resets any scroll immediately, and overlays live outside the stage.
- **Layout:** sections sit in rows with 80px between columns and 96px between rows, measured at each section's largest state (every picker combination), so no state makes sections overlap. Place a new section from measurements, not guesses.
- `.canvas-no-pan` on an element (or ancestor) stops one-pointer drags there from panning, so components stay interactive. A second touch still starts a pinch.
- `.canvas-scroll` on an element lets the wheel scroll content inside it (the nearest scrollable ancestor of the pointer within it) instead of panning, until that content reaches its end; then the canvas pans again. The sample pages on the Layouts page use it, and every `VariantGrid` is one, so scrolling components (wheel pickers, scrolling lists) scroll under the wheel. The wheel follows its main axis: a mostly horizontal swipe scrolls the nearest horizontal scroller (carousels), honouring RTL.
- `sections/SampleApp.vue` (an app shell with a sidebar) and `sections/SampleSite.vue` (a marketing page in a browser frame) are shared sample content: the Sidebar, App shell, Site header and Off-canvas menu sections are thin wrappers that map their pickers onto them.
- **Camera changes must stay cheap.** See [Performance](#performance).

## Performance

The world holds thousands of live components, and every frame of a pan or zoom has to stay cheap. Each rule below fixed a real regression that made dragging lag; `pnpm perf` (after `pnpm build`, `scripts/perf-canvas.mjs`) pans and zooms every page in every theme and fails if one comes back. It counts restyled elements, grid repaints and compositor layers from a Chromium trace, so its results don't depend on the machine.

| Rule | What broke | Where |
|---|---|---|
| Never set an inherited custom property on an ancestor of the world per frame, and never bind camera values into the template. | `--canvas-x/y` on `.canvas` restyled all ~5,500 elements per pan frame (~75ms on Inputs, about 13fps). | `applyCamera` in `CanvasViewport.vue` |
| The dot grid slides; it is never repositioned with `background-position`. `.canvas-grid` is one cell larger than the canvas, its own layer (`will-change: transform`), moved by a transform of less than a cell. Only a zoom (new cell size) repaints it. | Repainting and re-rastering a full-screen gradient every pan frame. | `applyCamera`, `.canvas-grid` |
| `--canvas-scale` is set by one adopted stylesheet rule matching only its readers (section headers, live popups and tooltips, the search spotlight), and it and `--canvas-header-zoom` are registered with `inherits: false`. A new reader joins that rule's selector. | A zoom restyled every control inside each header and popup (~950 elements per frame on Inputs). | `zoomRule`, `@property` in `playground.css` |
| The toolbar's zoom percentage updates once the camera rests (`controller.scale`), not per frame. | Its NumberFlow digits restarted their roll on every frame of a pinch. | `markMoving` |
| `[data-moving]` rules name elements by class. Never put `*` or a descendant combinator inside `:is()` after it. | `:is(.ui-loader, .ui-loader *)` made the toggle restyle the whole canvas twice per gesture (~7,000 elements). | `playground.css` |
| Looping loaders pause (`animation-play-state`) while the camera moves. | ~100 SVG loaders on Icons repainting every frame under the pan. | `playground.css` |
| No 3D transforms on repeated content on the canvas. | The date wheel's real 3D drum made ~3,000 GPU layers on Inputs. The kit keeps it as the default; the playground draws wheels flat with `provideWheelProjection("flat")` (`docs/components/date-wheel.md`). | `App.vue`, `wheel.css` |
| A drag-pan captures its pointer. | Content sliding under the cursor changed `:hover` (restyle and repaint) and hit-tested every frame. | `gestures.ts` |

