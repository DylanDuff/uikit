import { onMounted, ref, type Ref } from "vue"

/**
 * Reads a computed CSS value for each token from rendered elements, so
 * labels always match the CSS instead of duplicating semantic.css.
 * Elements need `data-token`; `read` turns the element's computed style
 * into a label.
 */
export function useMeasuredTokens(read: (style: CSSStyleDeclaration) => string) {
  const elements: Ref<HTMLElement[]> = ref([])
  const values = ref<Record<string, string>>({})
  onMounted(async () => {
    await document.fonts.ready
    values.value = Object.fromEntries(
      elements.value.map((element) => [element.dataset.token!, read(getComputedStyle(element))])
    )
  })
  return { elements, values }
}
