/**
 * Accessibility service: manages user preferences for accessibility
 * Persisted to localStorage and applied to document body via classes.
 */
import { writable } from 'svelte/store'

export type AccessibilityState = {
  reducedMotion: boolean
  highContrast: boolean
  largeText: boolean
  dyslexicFont: boolean
  captions: boolean
}

const KEY = 'lumi:accessibility'

const defaults: AccessibilityState = {
  reducedMotion: false,
  highContrast: false,
  largeText: false,
  dyslexicFont: false,
  captions: true
}

function load(): AccessibilityState {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return defaults
    return { ...defaults, ...JSON.parse(raw) }
  } catch {
    return defaults
  }
}

function applyToDocument(state: AccessibilityState) {
  const root = document.documentElement
  if (!root) return
  root.classList.toggle('a-reduced-motion', state.reducedMotion)
  root.classList.toggle('a-high-contrast', state.highContrast)
  root.classList.toggle('a-large-text', state.largeText)
  root.classList.toggle('a-dyslexic', state.dyslexicFont)
}

function createAccessibilityStore() {
  const initial = typeof window !== 'undefined' ? load() : defaults
  const { subscribe, set, update } = writable<AccessibilityState>(initial)

  subscribe((state) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {}
    if (typeof document !== 'undefined') applyToDocument(state)
  })

  return {
    subscribe,
    set,
    update,
    toggle: (k: keyof AccessibilityState) => update((s) => ({ ...s, [k]: !s[k] })),
    reset: () => set(defaults)
  }
}

export const accessibility = createAccessibilityStore()

// Simple announcer store for screen-reader messages
import { writable as w2 } from 'svelte/store'
export const srMessage = w2('')
export function announceForSR(message: string) {
  srMessage.set(message)
  // Clear after a moment to allow re-announcing same text later
  setTimeout(() => srMessage.set(''), 700)
}
