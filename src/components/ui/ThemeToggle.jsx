import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'

export default function ThemeToggle({ showLabel = false }) {
  const { theme, toggleTheme } = useTheme()
  const dark = theme === 'dark'
  const Icon = dark ? Sun : Moon
  const label = dark ? 'Switch to bright mode' : 'Switch to dark mode'
  return (
    <button type="button" className={showLabel ? 'td-footer-control' : 'td-icon'} aria-label={label} title={label} onClick={toggleTheme}>
      <Icon aria-hidden="true" size={19} strokeWidth={1.6} />
      {showLabel && (dark ? 'Bright Mode' : 'Dark Mode')}
    </button>
  )
}
