import { createContext, useContext, useEffect, useLayoutEffect, useState } from 'react'

const ThemeContext = createContext()
const systemTheme = () => window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'

function readPreference() {
  try {
    for (const key of ['theme', 'techdwar-theme']) {
      const value = localStorage.getItem(key)
      if (value === 'light' || value === 'dark') return value
    }
  } catch { /* Storage can be unavailable in private contexts. */ }
  return null
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => readPreference() || systemTheme())
  const [explicit, setExplicit] = useState(() => Boolean(readPreference()))

  useLayoutEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    root.classList.toggle('light', theme === 'light')
    root.dataset.theme = theme
    root.style.colorScheme = theme
  }, [theme])

  useEffect(() => {
    if (explicit) return
    const query = window.matchMedia('(prefers-color-scheme: dark)')
    const sync = () => setTheme(systemTheme())
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [explicit])

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    setExplicit(true)
    setTheme(next)
    try { localStorage.setItem('theme', next) } catch { /* The choice still applies in this tab. */ }
  }

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used within a ThemeProvider')
  return context
}
