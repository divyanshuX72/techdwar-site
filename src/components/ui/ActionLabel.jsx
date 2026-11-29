import { ArrowRight } from 'lucide-react'
import '@/styles/action-label.css'

function setSweepOrigin(event) {
  if (event.pointerType !== 'mouse') return
  const label = event.currentTarget
  const rect = label.getBoundingClientRect()
  const distances = [
    event.clientX - rect.left, rect.right - event.clientX,
    event.clientY - rect.top, rect.bottom - event.clientY,
  ]
  const edges = ['left', 'right', 'top', 'bottom']
  label.dataset.edge = edges[distances.indexOf(Math.min(...distances))]
}

export default function ActionLabel({ children, sweep }) {
  if (sweep) {
    const content = (
      <>
        <span className="sweep-arrow" aria-hidden="true"><ArrowRight size={14} strokeWidth={2} /></span>
        <span>{children}</span>
      </>
    )
    return (
      <span className="sweep-label" data-tone={sweep}
        onPointerEnter={setSweepOrigin} onPointerLeave={setSweepOrigin}
        onPointerDown={event => { if (event.pointerType === 'touch') event.currentTarget.dataset.pressed = 'true' }}
        onPointerUp={event => { delete event.currentTarget.dataset.pressed }}
        onPointerCancel={event => { delete event.currentTarget.dataset.pressed }}>
        <span className="sweep-row">{content}</span>
        <span className="sweep-row sweep-fill" aria-hidden="true">{content}</span>
      </span>
    )
  }
  return (
    <span className="action-label">
      <span className="action-label-track">
        {children}
        <span className="action-label-copy" aria-hidden="true">{children}</span>
      </span>
    </span>
  )
}
