import { useSyncExternalStore } from "react"

/**
 * Get the browser locale
 *
 * @remarks This function is a wrapper around the useSyncExternalStore hook to avoid hydration errors.
 * @returns The browser locale
 */
export const getBrowserLocale = () => useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

function subscribe(onStoreChange: () => void) {
  window.addEventListener("languagechange", onStoreChange)
  return () => window.removeEventListener("languagechange", onStoreChange)
}

function getSnapshot() {
  return navigator.languages[0] ?? navigator.language
}

function getServerSnapshot() {
  return undefined
}
