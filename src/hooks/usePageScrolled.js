import { useEffect, useState } from 'react'

export function usePageScrolled() {
  const [isScrolled, setIsScrolled] = useState(() => window.scrollY > 8)

  useEffect(() => {
    const update = () => setIsScrolled(window.scrollY > 8)
    window.addEventListener('scroll', update, { passive: true })
    update()
    return () => window.removeEventListener('scroll', update)
  }, [])

  return isScrolled
}
