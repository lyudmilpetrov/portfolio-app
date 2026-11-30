import { useEffect, useLayoutEffect, useState } from 'react'

type Theme = 'light' | 'dark'

const storageKey = 'portfolio-app-theme'
const systemThemeQuery = '(prefers-color-scheme: dark)'

function readPreference(): Theme | null {
  try {
    const saved = window.localStorage.getItem(storageKey)
    return saved === 'light' || saved === 'dark' ? saved : null
  } catch {
    return null
  }
}

function getSystemTheme(): Theme {
  return window.matchMedia(systemThemeQuery).matches ? 'dark' : 'light'
}

export function useTheme() {
  const [preference, setPreference] = useState(readPreference)
  const [systemTheme, setSystemTheme] = useState(getSystemTheme)
  const theme = preference ?? systemTheme

  useEffect(() => {
    const media = window.matchMedia(systemThemeQuery)
    const syncSystemTheme = () => setSystemTheme(media.matches ? 'dark' : 'light')

    media.addEventListener('change', syncSystemTheme)
    syncSystemTheme()

    return () => media.removeEventListener('change', syncSystemTheme)
  }, [])

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    setPreference(nextTheme)

    try {
      window.localStorage.setItem(storageKey, nextTheme)
    } catch {
      // The preference still applies to the current page when storage is unavailable.
    }
  }

  return { theme, toggleTheme }
}
