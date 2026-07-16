import { useContext } from 'react'
import { ThemeContext } from '@/contexts/ThemeContext'

/**
 * Convenience hook for accessing theme context.
 * @returns {{ theme: 'light'|'dark', isDark: boolean, toggleTheme: () => void, setTheme: (t: string) => void }}
 */
export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
