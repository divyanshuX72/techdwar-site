import { NavLink, useLocation } from 'react-router-dom'
import { House, Layers, Package, Info, Newspaper, Mail } from 'lucide-react'
import { NAV_LINKS } from '@/constants/navigation'
import ActionLabel from '@/components/ui/ActionLabel'

const icons = { '/': House, '/services': Layers, '/products': Package, '/about': Info, '/blog': Newspaper, '/contact': Mail }

export default function PageNavigation({ mobile = false, onNavigate }) {
  const { pathname, key } = useLocation()
  return (
    <nav className={mobile ? 'td-mobile-nav' : 'td-desktop-nav'} aria-label="Main navigation">
      {NAV_LINKS.map(({ href, label }) => {
        const Icon = mobile && icons[href]
        return (
          <NavLink key={href} to={href} end={href === '/'}
            state={href === '/contact' ? { source: pathname, formVisit: key } : undefined}
            onClick={onNavigate} className="td-nav-item">
            {Icon && <Icon size={20} strokeWidth={1.7} aria-hidden="true" />}
            <span><ActionLabel>{label}</ActionLabel></span>
          </NavLink>
        )
      })}
    </nav>
  )
}
