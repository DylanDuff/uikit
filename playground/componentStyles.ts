// Every component stylesheet, as the same modules the components import
// themselves (so nothing loads twice): the canvas also shows kit classes
// outside their components, e.g. a bare .ui-field. Kept out of main.ts
// because Vite hoists eager globs above that file's own imports, and core
// must load first.
import.meta.glob("@uikit/css/components/*.css", { eager: true })
