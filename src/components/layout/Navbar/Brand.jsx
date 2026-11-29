import { Link } from 'react-router-dom'
import { useTheme } from '@/contexts/ThemeContext'
import { SITE } from '@/constants/site'

export default function Brand({ onClick, footer = false }) {
  const { theme } = useTheme()
  const logo = theme === 'dark' ? 'dark' : 'bright'

  return (
    <Link to="/" className={footer ? 'td-footer-brand' : 'td-brand'} aria-label={`${SITE.shortName} home`} onClick={onClick}>
      <img src={`/brand/techdwar-${logo}.png`} width="44" height="33" alt="" />
      <span>{SITE.shortName}</span>
    </Link>
  )
}
