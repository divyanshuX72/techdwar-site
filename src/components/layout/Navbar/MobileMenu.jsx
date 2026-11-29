import { useEffect, useRef, useState } from 'react'
import { Mail, X } from 'lucide-react'
import ThemeToggle from '@/components/ui/ThemeToggle'
import { company } from '@/data/company'
import { footer } from '@/data/footer'
import Brand from './Brand'
import PageNavigation from './PageNavigation'

export default function MobileMenu({ onClose, openerRef }) {
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const [closing, setClosing] = useState(false)

  useEffect(() => {
    const dialog = dialogRef.current
    const opener = openerRef.current
    const previousOverflow = document.documentElement.style.overflow
    dialog.showModal()
    closeRef.current.focus()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = previousOverflow
      dialog.close()
      if (opener?.isConnected) opener.focus({ preventScroll: true })
    }
  }, [openerRef])

  function dismiss() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) onClose()
    else setClosing(true)
  }

  return (
    <dialog ref={dialogRef} id="mobile-navigation" aria-label="Site menu"
      className="td-mobile-menu" data-closing={closing} data-lenis-prevent=""
      onClick={(event) => {
        if (event.target !== event.currentTarget) return
        const bounds = event.currentTarget.getBoundingClientRect()
        if (event.clientX < bounds.left || event.clientX >= bounds.right) dismiss()
      }}
      onCancel={(event) => { event.preventDefault(); dismiss() }}
      onAnimationEnd={(event) => {
        if (closing && event.animationName === 'td-menu-exit') onClose()
      }}>
      <div className="td-mobile-top">
        <Brand onClick={onClose} />
        <div className="td-nav-actions">
          <button className="td-icon" type="button" onClick={dismiss} ref={closeRef} aria-label="Close menu">
            <X aria-hidden="true" size={21} />
          </button>
        </div>
      </div>
      <div className="td-mobile-body">
        <PageNavigation mobile onNavigate={onClose} />
      </div>
      <div className="td-mobile-theme">
        <ThemeToggle />
      </div>
      <footer className="td-mobile-footer">
        <a href={`mailto:${company.contact.general.email}`}>
          <Mail size={15} strokeWidth={1.6} aria-hidden="true" />
          {company.contact.general.email}
        </a>
        <small>{footer.copyright.replace('{year}', String(new Date().getFullYear()))}</small>
      </footer>
    </dialog>
  )
}
