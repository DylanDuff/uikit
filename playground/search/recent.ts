import { ref } from "vue"

/*
 * Recently opened search results, newest first, kept in localStorage so
 * they survive a reload. Storage can be missing or throw (private
 * windows, blocked site data); the list then lasts for the visit.
 */
const storageKey = "uikit-playground-recent"
const limit = 5

function load(): string[] {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? "[]")
    return Array.isArray(saved) ? saved.filter((value) => typeof value === "string").slice(0, limit) : []
  } catch {
    return []
  }
}

export const recent = ref<string[]>(load())

export function remember(value: string) {
  recent.value = [value, ...recent.value.filter((entry) => entry !== value)].slice(0, limit)
  try {
    localStorage.setItem(storageKey, JSON.stringify(recent.value))
  } catch {
    // Not persisted; still remembered for this visit.
  }
}
