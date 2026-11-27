import type { Component } from "vue"
import type { IconName } from "@uikit/components/icons"
import type { SectionControls } from "./canvas/sectionState"
import tokens from "@uikit/tokens/tokens.json"
import UiButton from "@uikit/components/UiButton.vue"
import UiCheckbox from "@uikit/components/UiCheckbox.vue"
import UiColorPicker from "@uikit/components/UiColorPicker.vue"
import UiCombobox from "@uikit/components/UiCombobox.vue"
import UiInput from "@uikit/components/UiInput.vue"
import UiNumberInput from "@uikit/components/UiNumberInput.vue"
import UiSliderInput from "@uikit/components/UiSliderInput.vue"
import UiChip from "@uikit/components/UiChip.vue"
import UiProgress from "@uikit/components/UiProgress.vue"
import UiAvatar from "@uikit/components/UiAvatar.vue"
import UiTextarea from "@uikit/components/UiTextarea.vue"
import UiAccordion from "@uikit/components/UiAccordion.vue"
import UiStatusDot from "@uikit/components/UiStatusDot.vue"
import UiOtpInput from "@uikit/components/UiOtpInput.vue"
import UiRadioGroup from "@uikit/components/UiRadioGroup.vue"
import UiSelect from "@uikit/components/UiSelect.vue"
import UiSlider from "@uikit/components/UiSlider.vue"
import UiSwitch from "@uikit/components/UiSwitch.vue"
import UiInkwellGroup from "@uikit/components/UiInkwellGroup.vue"
import UiLink from "@uikit/components/UiLink.vue"
import UiBreadcrumb from "@uikit/components/UiBreadcrumb.vue"
import UiLoader from "@uikit/components/UiLoader.vue"
import UiMenuToggle from "@uikit/components/UiMenuToggle.vue"
import UiCalendar from "@uikit/components/UiCalendar.vue"
import UiDateWheel from "@uikit/components/UiDateWheel.vue"
import UiEditor from "@uikit/components/UiEditor.vue"
import { buttonMeta } from "@uikit/components/button.meta"
import { checkboxMeta } from "@uikit/components/checkbox.meta"
import { colorPickerMeta } from "@uikit/components/color-picker.meta"
import { comboboxMeta } from "@uikit/components/combobox.meta"
import { inputMeta } from "@uikit/components/input.meta"
import { numberInputMeta } from "@uikit/components/number-input.meta"
import { sliderInputMeta } from "@uikit/components/slider-input.meta"
import { segmentsMeta } from "@uikit/components/segments.meta"
import { chipMeta } from "@uikit/components/chip.meta"
import { progressMeta } from "@uikit/components/progress.meta"
import { avatarMeta } from "@uikit/components/avatar.meta"
import { textareaMeta } from "@uikit/components/textarea.meta"
import { accordionMeta } from "@uikit/components/accordion.meta"
import { statusDotMeta } from "@uikit/components/status-dot.meta"
import { otpInputMeta } from "@uikit/components/otp-input.meta"
import type { ComponentMeta } from "@uikit/components/meta"
import { radioMeta } from "@uikit/components/radio.meta"
import { selectMeta } from "@uikit/components/select.meta"
import { sliderMeta } from "@uikit/components/slider.meta"
import { switchMeta } from "@uikit/components/switch.meta"
import { inkwellMeta } from "@uikit/components/inkwell.meta"
import { linkMeta } from "@uikit/components/link.meta"
import { breadcrumbMeta } from "@uikit/components/breadcrumb.meta"
import { loaderMeta } from "@uikit/components/loader.meta"
import { menuToggleMeta } from "@uikit/components/menu-toggle.meta"
import { calendarMeta } from "@uikit/components/calendar.meta"
import { dateWheelMeta } from "@uikit/components/date-wheel.meta"
import { editorMeta } from "@uikit/components/editor.meta"
import { carouselMeta } from "@uikit/components/carousel.meta"
import { tableOfContentsMeta } from "@uikit/components/table-of-contents.meta"
import VariantGrid from "./VariantGrid.vue"
import PaletteSection from "./sections/PaletteSection.vue"
import PopupsSection from "./sections/PopupsSection.vue"
import SegmentsSection from "./sections/SegmentsSection.vue"
import AvatarStackSection from "./sections/AvatarStackSection.vue"
import NumberSection from "./sections/NumberSection.vue"
import TableSection from "./sections/TableSection.vue"
import PromptSection from "./sections/PromptSection.vue"
import CodeSection from "./sections/CodeSection.vue"
import SidebarSection from "./sections/SidebarSection.vue"
import BrowserSection from "./sections/BrowserSection.vue"
import ToastSection from "./sections/ToastSection.vue"
import AppShellSection from "./sections/AppShellSection.vue"
import SiteHeaderSection from "./sections/SiteHeaderSection.vue"
import OffCanvasSection from "./sections/OffCanvasSection.vue"
import MorphMenuSection from "./sections/MorphMenuSection.vue"
import DialogSection from "./sections/DialogSection.vue"
import RadiusSection from "./sections/RadiusSection.vue"
import SpacingSection from "./sections/SpacingSection.vue"
import TooltipSection from "./sections/TooltipSection.vue"
import TypographySection from "./sections/TypographySection.vue"
import ProseSection from "./sections/ProseSection.vue"
import IconsSection from "./sections/IconsSection.vue"
import LoaderResultsSection from "./sections/LoaderResultsSection.vue"
import EasingSection from "./sections/EasingSection.vue"
import MotionPresetsSection from "./sections/MotionPresetsSection.vue"
import LineChartSection from "./sections/LineChartSection.vue"
import AreaChartSection from "./sections/AreaChartSection.vue"
import BarChartSection from "./sections/BarChartSection.vue"
import DonutChartSection from "./sections/DonutChartSection.vue"
import HeatmapSection from "./sections/HeatmapSection.vue"
import SparklineSection from "./sections/SparklineSection.vue"
import ThemesSection from "./sections/ThemesSection.vue"
import CarouselSection from "./sections/CarouselSection.vue"
import ShadowsSection from "./sections/ShadowsSection.vue"
import ScrollbarsSection from "./sections/ScrollbarsSection.vue"
import TableOfContentsSection from "./sections/TableOfContentsSection.vue"
import { chartHues } from "./charts/sampleData"

/*
 * Canvas pages, like Figma pages: each page is its own canvas of sections
 * placed at fixed world coordinates (px at 100% zoom). Foundations holds
 * the token primitives; Inputs and Blocks hold components; Charts holds
 * the Unovis charts with sample data; Layouts holds
 * page-level presets (app shells, site headers, menus); Icons shows the
 * kit's icon set and its animated SVGs (loaders, menu toggles). Add a section by
 * creating sections/<Name>Section.vue and placing it on a page here.
 */
export interface CanvasSectionEntry {
  id: string
  title: string
  x: number
  y: number
  component: Component
  /** Props for `component`. */
  props?: Record<string, unknown>
  /** Header dropdowns: `state` for component previews (a meta's state keys), or any named axis. */
  controls?: SectionControls
  /** Its developer reference, from the repo root (e.g. "docs/components/button.md"); the search palette links it. */
  docs?: string
}

export interface CanvasPage {
  id: string
  title: string
  /** Shown before the title in the page list. */
  icon: IconName
  sections: CanvasSectionEntry[]
}

export const pages: CanvasPage[] = [
  {
    id: "foundations",
    title: "Foundations",
    icon: "palette",
    sections: [
      {
        id: "typography",
        docs: "docs/tokens.md",
        title: "Typography",
        x: 0,
        y: 0,
        component: TypographySection,
        controls: { weight: Object.keys(tokens.typography.weights), font: Object.keys(tokens.typography.fonts) },
      },
      {
        id: "prose",
        title: "Prose",
        x: 3554,
        y: 0,
        component: ProseSection,
        controls: { size: ["md", "sm", "lg"], font: ["sans", "serif"] },
        docs: "docs/components/prose.md",
      },
      { id: "palette", title: "Colour palette", x: 1224, y: 0, component: PaletteSection, docs: "docs/tokens.md" },
      { id: "radius", title: "Radius", x: 2160, y: 0, component: RadiusSection, docs: "docs/tokens.md" },
      { id: "spacing", title: "Spacing", x: 2160, y: 384, component: SpacingSection, docs: "docs/tokens.md" },
      // Motion is built like typography: easing primitives, then presets per job.
      { id: "easing", title: "Easing curves", x: 0, y: 1454, component: EasingSection, docs: "docs/tokens.md" },
      { id: "motion-presets", title: "Motion presets", x: 1224, y: 1454, component: MotionPresetsSection, docs: "docs/tokens.md" },
      // Light, dark and glass side by side, each card pinned with [data-theme].
      { id: "themes", title: "Themes", x: 2160, y: 902, component: ThemesSection, docs: "docs/tokens.md" },
      // Elevation, built like motion: a primitive scale, then one role per job.
      {
        id: "shadows",
        title: "Shadows",
        x: 2160,
        y: 1485,
        component: ShadowsSection,
        controls: { theme: ["light", "dark", "glass"] },
        docs: "docs/tokens.md",
      },
      // The one scrollbar every scroller uses (.ui-scrollbar).
      {
        id: "scrollbars",
        title: "Scrollbars",
        x: 2160,
        y: 2267,
        component: ScrollbarsSection,
        controls: { thumbs: ["on hover", "always shown"], theme: ["light", "dark", "glass"] },
        docs: "docs/components/scrollbar.md",
      },
    ],
  },
  {
    id: "inputs",
    title: "Inputs",
    icon: "text-field",
    sections: [
      componentSection("Button", UiButton, buttonMeta, 0, 0),
      componentSection("Switch", UiSwitch, switchMeta, 720, 0),
      componentSection("Checkbox", UiCheckbox, checkboxMeta, 1191, 0),
      componentSection("Slider", UiSlider, sliderMeta, 0, 492),
      componentSection("Radio", UiRadioGroup, radioMeta, 1611, 0),
      componentSection("Inkwell", UiInkwellGroup, inkwellMeta, 2496, 0),
      componentSection("Input", UiInput, inputMeta, 624, 492),
      componentSection("Select", UiSelect, selectMeta, 1248, 492),
      componentSection("Combobox", UiCombobox, comboboxMeta, 1872, 492, "docs/components/popups.md"),
      componentSection("Textarea", UiTextarea, textareaMeta, 0, 966),
      componentSection("OTP input", UiOtpInput, otpInputMeta, 624, 966),
      componentSection("Number input", UiNumberInput, numberInputMeta, 1456, 966),
      componentSection("Slider input", UiSliderInput, sliderInputMeta, 2080, 966),
      componentSection("Colour picker", UiColorPicker, colorPickerMeta, 2936, 966),
      // Segmented control and tabs share one look and meta: one section, a behaviour picker.
      {
        id: "segments",
        docs: "docs/components/segments.md",
        title: "Segmented control & tabs",
        x: 0,
        y: 1604,
        component: SegmentsSection,
        controls: { behaviour: ["segmented control", "tabs"], state: Object.keys(segmentsMeta.states) },
      },
      // Token input and command palette share the popup list layer.
      { id: "prompt", title: "Token input & command", x: 0, y: 2062, component: PromptSection, docs: "docs/components/command.md" },
      // Dates: the desktop month grid, and iOS-style drums.
      componentSection("Calendar", UiCalendar, calendarMeta, 1201, 1374),
      componentSection("Date wheel", UiDateWheel, dateWheelMeta, 0, 2772),
      // Rich text: Tiptap editing, UI SDK toolbar, prose-styled content.
      componentSection("Rich text editor", UiEditor, editorMeta, 1201, 2772),
    ],
  },
  {
    id: "blocks",
    title: "Blocks",
    icon: "widget",
    sections: [
      componentSection("Chip", UiChip, chipMeta, 0, 0),
      componentSection("Status dot", UiStatusDot, statusDotMeta, 1018, 0, "docs/components/chip.md"),
      // Popover, select menu and combobox list share one popup layer (popup.css).
      { id: "popups", title: "Popups", x: 1573, y: 0, component: PopupsSection, docs: "docs/components/popups.md" },
      // A pill that springs open into its menu; one stage per docked edge.
      {
        id: "morph-menu",
        docs: "docs/components/morph-menu.md",
        title: "Morph menu",
        x: 3244,
        y: 892,
        component: MorphMenuSection,
        controls: { theme: ["page", "dark", "glass"], toggle: [...menuToggleMeta.variants] },
      },
      componentSection("Avatar", UiAvatar, avatarMeta, 0, 484),
      { id: "avatar-stack", title: "Avatar stack", x: 660, y: 484, component: AvatarStackSection, docs: "docs/components/avatar.md" },
      componentSection("Progress", UiProgress, progressMeta, 1216, 484),
      componentSection("Link", UiLink, linkMeta, 1936, 484),
      // Separator variants × sizes; the state picker shows icons, collapsing, truncation and the compact layouts.
      componentSection("Breadcrumb", UiBreadcrumb, breadcrumbMeta, 1250, 2210),
      // Tables holding other components; pickers set variant, density and stripes on all of them.
      {
        id: "tables",
        docs: "docs/components/table.md",
        title: "Table",
        x: 0,
        y: 892,
        component: TableSection,
        controls: { variant: ["card", "plain"], density: ["comfortable", "default", "compact"], stripes: ["off", "on"] },
      },
      componentSection("Accordion", UiAccordion, accordionMeta, 882, 892),
      { id: "code", title: "Code block", x: 2170, y: 892, component: CodeSection, docs: "docs/components/code-block.md" },
      // App navigation in a small app frame.
      {
        id: "sidebar",
        docs: "docs/components/sidebar.md",
        title: "Sidebar",
        x: 2503,
        y: 0,
        component: SidebarSection,
        controls: { variant: ["sidebar", "inset"], theme: ["page", "dark", "glass"], width: ["expanded", "collapsed"] },
      },
      // UiNumber (NumberFlow): formats rolling between values.
      { id: "number", title: "Number", x: 3244, y: 1404, component: NumberSection, docs: "docs/components/number.md" },
      // A browser window drawn around content.
      { id: "browser", title: "Browser frame", x: 3481, y: 0, component: BrowserSection, docs: "docs/components/browser-frame.md" },
      // UiTooltip: static specimens plus live triggers (grouping, shortcuts, touch).
      { id: "tooltip", title: "Tooltip", x: 2170, y: 1782, component: TooltipSection, docs: "docs/components/tooltip.md" },
      // Working toasts at the viewport's edge (UiToaster); pickers move and restyle the stack.
      {
        id: "toasts",
        docs: "docs/components/toast.md",
        title: "Toasts",
        x: 3963,
        y: 892,
        component: ToastSection,
        controls: {
          side: ["bottom", "top"],
          align: ["end", "center", "start"],
          "close button": ["off", "on"],
          colours: ["plain", "rich"],
          stack: ["collapsed", "expanded"],
        },
      },
      // Adaptive dialogs: centred on desktop, a draggable bottom sheet below 48rem.
      {
        id: "dialog",
        docs: "docs/components/dialog.md",
        title: "Dialog",
        x: 0,
        y: 2210,
        component: DialogSection,
        controls: { presentation: ["auto", "sheet", "dialog"] },
      },
      // Pure CSS carousel: scroll snap plus generated buttons and markers where supported.
      {
        id: "carousel",
        title: "Carousel",
        x: 0,
        y: 2538,
        component: CarouselSection,
        controls: { state: Object.keys(carouselMeta.states), size: ["md", "sm", "lg"] },
        docs: "docs/components/carousel.md",
      },
      // A docs page scrolling in a frame, with a sticky scroll-spy table of contents.
      {
        id: "toc",
        title: "Table of contents",
        x: 1154,
        y: 2538,
        component: TableOfContentsSection,
        // The default size first: pickers start on their first option.
        controls: {
          variant: [...tableOfContentsMeta.variants],
          size: ["md", "sm"],
          "sub-items": ["always shown", "active section"],
          depth: ["all levels", "top level"],
        },
        docs: "docs/components/table-of-contents.md",
      },
    ],
  },
  {
    id: "charts",
    title: "Charts",
    icon: "chart",
    sections: [
      // Unovis charts themed from kit tokens (chart.css); sample data in charts/sampleData.ts.
      { id: "line-chart", title: "Line chart", x: 0, y: 0, component: LineChartSection, controls: { curve: ["smooth", "linear", "step"] }, docs: "docs/components/chart.md" },
      {
        id: "area-chart",
        docs: "docs/components/chart.md",
        title: "Area chart",
        x: 720,
        y: 0,
        component: AreaChartSection,
        controls: { layout: ["stacked", "overlapping"], curve: ["smooth", "linear", "step"] },
      },
      {
        id: "bar-chart",
        docs: "docs/components/chart.md",
        title: "Bar chart",
        x: 0,
        y: 560,
        component: BarChartSection,
        controls: { layout: ["grouped", "stacked"], orientation: ["vertical", "horizontal"] },
      },
      { id: "donut-chart", title: "Donut chart", x: 720, y: 560, component: DonutChartSection, docs: "docs/components/chart.md" },
      { id: "sparklines", title: "Sparklines", x: 1440, y: 0, component: SparklineSection, docs: "docs/components/chart.md" },
      // A year of days, contributions-graph style; pickers set the hue and the first weekday.
      { id: "heatmap", title: "Heatmap", x: 0, y: 1120, component: HeatmapSection, controls: { colour: chartHues, week: ["sunday", "monday"] }, docs: "docs/components/chart.md" },
    ],
  },
  {
    id: "layouts",
    title: "Layouts",
    icon: "window",
    sections: [
      // App shells: a sidebar beside the page, or the page as an inset card.
      {
        id: "app-shell",
        docs: "docs/components/app-shell.md",
        title: "App shell",
        x: 0,
        y: 0,
        component: AppShellSection,
        controls: { layout: ["sidebar", "inset content"], theme: ["page", "dark", "glass"], width: ["expanded", "collapsed"] },
      },
      // Marketing pages in a browser frame; the pages scroll inside it.
      {
        id: "site-header",
        docs: "docs/components/site-header.md",
        title: "Site header",
        x: 978,
        y: 0,
        component: SiteHeaderSection,
        controls: { cta: ["absorbed on scroll", "always"] },
      },
      {
        id: "off-canvas",
        docs: "docs/components/off-canvas.md",
        title: "Off-canvas menu",
        x: 2084,
        y: 0,
        component: OffCanvasSection,
        controls: { side: ["end", "start"], variant: ["panel", "floating"] },
      },
    ],
  },
  {
    id: "icons",
    title: "Icons",
    icon: "star",
    sections: [
      { id: "icons", title: "Icons", x: 0, y: 0, component: IconsSection, docs: "docs/components/icon.md" },
      // Animated SVGs: loaders, and menu buttons whose lines become a close mark.
      componentSection("Loading indicators", UiLoader, loaderMeta, 1126, 0),
      // Spinners resolving to success, warning or error, with a replay button.
      { id: "loader-results", title: "Loader results", x: 1829, y: 0, component: LoaderResultsSection, docs: "docs/components/loader.md" },
      componentSection("Menu toggle", UiMenuToggle, menuToggleMeta, 1126, 315),
    ],
  },
]

/** A kit component section: every variant × size from its meta, with a state picker. `docs` defaults to the meta's name. */
function componentSection(
  title: string,
  component: Component,
  meta: ComponentMeta,
  x: number,
  y: number,
  docs = `docs/components/${meta.name}.md`
): CanvasSectionEntry {
  return {
    id: meta.name,
    title,
    x,
    y,
    docs,
    component: VariantGrid,
    props: { component, meta },
    controls: { state: Object.keys(meta.states) },
  }
}
