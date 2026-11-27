import { ref, watchEffect } from "vue"
import type { Theme } from "@uikit/components/theme"

/*
 * The canvas theme, shared by the theme switch and the glass backdrop
 * photo. Applied as [data-theme] on the root. Not persisted.
 */
export const pageTheme = ref<Theme>("light")

watchEffect(() => {
  document.documentElement.dataset.theme = pageTheme.value
})
