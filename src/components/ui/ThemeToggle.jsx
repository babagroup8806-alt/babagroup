/* ------------------------------------------------------------------
   Light / dark mode toggle. Persists the choice in localStorage and
   respects the system preference on first visit.
------------------------------------------------------------------ */

import { useCallback, useEffect, useState } from 'react'
import { FaSun, FaMoon } from 'react-icons/fa'
import { cn } from '../../lib/utils'

const STORAGE_KEY = 'baba-theme'

function loadTheme() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'light' || stored === 'dark') {
      return stored
    }
  } catch {
    // localStorage may be unavailable (e.g. private mode)
  }
  return typeof window !== 'undefined' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

export function ThemeToggle({ className = '' }) {
  const root = typeof document !== 'undefined' ? document.documentElement : null

  // Read the saved theme / system preference synchronously on first render
  // so there is no flash and no setState inside an effect.
  const [theme, setTheme] = useState(loadTheme)

  const applyTheme = useCallback((t) => {
    if (!root) return
    if (t === 'dark') {
      root.classList.add('dark')
      root.style.colorScheme = 'dark'
    } else {
      root.classList.remove('dark')
      root.style.colorScheme = 'light'
    }
    try {
      localStorage.setItem(STORAGE_KEY, t)
    } catch {
      // localStorage may be unavailable
    }
  }, [root])

  // Sync the DOM theme whenever the theme state changes (DOM-only, no setState).
  useEffect(() => {
    applyTheme(theme)
  }, [theme, applyTheme])

  const toggle = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }, [])

  if (!root) return null

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={
        theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'
      }
      className={cn(
        'inline-flex items-center justify-center rounded-md p-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2',
        'bg-[var(--color-primary-hover)] text-[var(--color-primary-foreground)] hover:bg-[var(--color-primary)]',
        className
      )}
    >
      {theme === 'light' ? <FaMoon size={18} /> : <FaSun size={18} />}
      <span className="sr-only">
        {theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
      </span>
    </button>
  )
}
