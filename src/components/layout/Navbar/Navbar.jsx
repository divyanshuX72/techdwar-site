import { useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Menu } from 'lucide-react'
import { usePageScrolled } from '@/hooks/usePageScrolled'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import ThemeToggle from '@/components/ui/ThemeToggle'
import Brand from './Brand'
import PageNavigation from './PageNavigation'
import MobileMenu from './MobileMenu'
import '@/styles/navigation.css'

function Header({ home, desktop }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const openerRef = useRef(null)
  const isScrolled = usePageScrolled()
  return (
    <>
      <header className="td-header" data-tinted={!home || isScrolled}>
        <div className="td-nav-bar container-max">
          <Brand />
          {desktop && <PageNavigation />}
          <div className="td-nav-actions">
            {desktop && <ThemeToggle />}
            {!desktop && (
              <button ref={openerRef} className="td-icon td-menu-opener" type="button" aria-label="Open menu"
                aria-expanded={mobileOpen} aria-haspopup="dialog" onClick={() => setMobileOpen(true)}>
                <Menu size={21} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </header>
      {mobileOpen && <MobileMenu openerRef={openerRef} onClose={() => setMobileOpen(false)} />}
    </>
  )
}

export default function Navbar() {
  const location = useLocation()
  const desktop = useMediaQuery('(min-width: 60rem)')
  return <Header key={`${location.pathname}-${desktop}`} desktop={desktop} home={location.pathname === '/'} />
}
