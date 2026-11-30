import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Page-wide store coordinating single-active-photo state across all
 * interactive editorial images (About galleries, founder portraits, and
 * standalone ImageWrapper instances).
 *
 * Keying state by `photoId` (e.g. image `src` in looping galleries) ensures
 * seamless loop duplicates stay in sync and tapping any image resets the
 * previously active image anywhere on the page.
 */
let activePhotoId = null
const subscribers = new Set()
const mountCounts = new Map()

function notifySubscribers() {
  subscribers.forEach((listener) => listener(activePhotoId))
}

function setActivePhotoId(nextId) {
  if (activePhotoId === nextId) return
  activePhotoId = nextId
  notifySubscribers()
}

function isFineHoverDesktop() {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches
}

/**
 * Checks whether the event target belongs to another interactive control
 * (e.g. a wrapping <Link> or an overlaid <button>) that is not `frameEl`.
 */
function hitsOtherInteractiveControl(target, frameEl) {
  if (!(target instanceof Element)) return false
  const interactive = target.closest('a, button, [role="link"]')
  return Boolean(interactive && interactive !== frameEl)
}

/**
 * Tracks one active touch/pen tap gesture globally so tapping a continuously
 * moving gallery photo succeeds even if the frame shifts beneath the finger
 * between `pointerdown` and `pointerup`.
 */
let pendingTap = null
let suppressedClick = null

function clearPendingTapListeners() {
  window.removeEventListener('pointermove', onWindowPointerMove)
  window.removeEventListener('pointerup', onWindowPointerUp)
  window.removeEventListener('pointercancel', onWindowPointerCancel)
  window.removeEventListener('scroll', onWindowScroll, true)
  pendingTap = null
}

function onWindowPointerMove(event) {
  if (!pendingTap || event.pointerId !== pendingTap.pointerId) return
  const dx = event.clientX - pendingTap.startX
  const dy = event.clientY - pendingTap.startY
  if (Math.hypot(dx, dy) > pendingTap.moveThreshold) {
    pendingTap.moved = true
  }
}

function onWindowScroll() {
  if (!pendingTap) return
  if (Math.abs(window.scrollY - pendingTap.startScrollY) > 4) {
    pendingTap.moved = true
  }
}

function onWindowPointerCancel(event) {
  if (!pendingTap || event.pointerId !== pendingTap.pointerId) return
  clearPendingTapListeners()
}

function onWindowPointerUp(event) {
  if (!pendingTap || event.pointerId !== pendingTap.pointerId) return
  const { photoId, moved, onTapComplete } = pendingTap
  clearPendingTapListeners()

  suppressedClick = { photoId, time: performance.now() }
  if (moved) return

  onTapComplete()
}

/**
 * Coordinates touch tap-to-toggle and keyboard focus/activate/reset for a
 * single interactive photo identified by `photoId`.
 *
 * @param {string} photoId - Unique key for the image (shared across loop duplicates).
 * @param {Object} [options]
 * @param {boolean} [options.enabled=true] - Disable when inside a link or non-interactive.
 * @param {number} [options.moveThreshold=10] - Max px movement before treating as scroll.
 */
export function useColorRevealItem(photoId, {
  enabled = true,
  moveThreshold = 10,
} = {}) {
  const [currentActiveId, setCurrentActiveId] = useState(activePhotoId)
  const [resetWhileFocused, setResetWhileFocused] = useState(false)
  const lastTouchTimeRef = useRef(0)

  useEffect(() => {
    if (!enabled) return undefined
    const listener = (nextId) => setCurrentActiveId(nextId)
    subscribers.add(listener)
    setCurrentActiveId(activePhotoId)

    return () => {
      subscribers.delete(listener)
    }
  }, [enabled])

  useEffect(() => {
    if (!enabled || !photoId) return undefined

    mountCounts.set(photoId, (mountCounts.get(photoId) || 0) + 1)

    return () => {
      if (pendingTap?.photoId === photoId) {
        clearPendingTapListeners()
      }
      const nextCount = (mountCounts.get(photoId) || 1) - 1
      if (nextCount <= 0) {
        mountCounts.delete(photoId)
        if (activePhotoId === photoId) {
          setActivePhotoId(null)
        }
      } else {
        mountCounts.set(photoId, nextCount)
      }
    }
  }, [enabled, photoId])

  const isActive = enabled && currentActiveId === photoId
  const isReset = enabled && !isActive && resetWhileFocused

  useEffect(() => {
    if (isActive) {
      setResetWhileFocused(false)
    }
  }, [isActive])

  const handleToggle = useCallback((el, fromKeyboard = false) => {
    if (!enabled || !photoId) return

    if (activePhotoId === photoId) {
      setActivePhotoId(null)
      if (fromKeyboard || document.activeElement === el) {
        setResetWhileFocused(true)
      }
    } else {
      setResetWhileFocused(false)
      setActivePhotoId(photoId)
    }
  }, [enabled, photoId])

  const onPointerDown = useCallback((event) => {
    if (!enabled || !photoId) return
    if (event.button !== 0 && event.pointerType === 'mouse') return
    if (hitsOtherInteractiveControl(event.target, event.currentTarget)) return

    const isTouchOrPen = event.pointerType === 'touch' || event.pointerType === 'pen'
    /* On fine-hover desktop, mouse hover handles reveal/reset cleanly. */
    if (!isTouchOrPen && isFineHoverDesktop()) return

    lastTouchTimeRef.current = performance.now()
    clearPendingTapListeners()

    const targetEl = event.currentTarget
    pendingTap = {
      photoId,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startScrollY: window.scrollY,
      moveThreshold,
      moved: false,
      onTapComplete: () => {
        if (activePhotoId === photoId) {
          setActivePhotoId(null)
          if (document.activeElement === targetEl) {
            setResetWhileFocused(true)
          }
        } else {
          setResetWhileFocused(false)
          setActivePhotoId(photoId)
        }
      },
    }

    window.addEventListener('pointermove', onWindowPointerMove, { passive: true })
    window.addEventListener('pointerup', onWindowPointerUp, { passive: true })
    window.addEventListener('pointercancel', onWindowPointerCancel, { passive: true })
    window.addEventListener('scroll', onWindowScroll, { capture: true, passive: true })
  }, [enabled, photoId, moveThreshold])

  const onClick = useCallback((event) => {
    if (!enabled || !photoId) return
    if (hitsOtherInteractiveControl(event.target, event.currentTarget)) return

    const isKeyboardClick = event.detail === 0
    if (
      !isKeyboardClick
      && suppressedClick?.photoId === photoId
      && performance.now() - suppressedClick.time < 450
    ) {
      suppressedClick = null
      return
    }
    suppressedClick = null

    if (!isKeyboardClick && isFineHoverDesktop()) {
      /* On fine-hover desktop, mouse clicks must not lock colour after pointer leaves. */
      return
    }

    handleToggle(event.currentTarget, isKeyboardClick)
  }, [enabled, photoId, handleToggle])

  const onKeyDown = useCallback((event) => {
    if (!enabled || !photoId) return
    if (hitsOtherInteractiveControl(event.target, event.currentTarget)) return

    if (event.key === 'Escape') {
      if (activePhotoId === photoId) {
        setActivePhotoId(null)
      }
      setResetWhileFocused(true)
      return
    }

    /* Native <button> dispatches onClick for Enter and Space automatically. */
    if (event.currentTarget.tagName === 'BUTTON') return

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      handleToggle(event.currentTarget, true)
    }
  }, [enabled, photoId, handleToggle])

  const onBlur = useCallback(() => {
    setResetWhileFocused(false)
  }, [])

  const onFocus = useCallback(() => {
    /* If focus arrived immediately after a touch pointerdown, keep touch state intact. */
    if (performance.now() - lastTouchTimeRef.current > 150) {
      setResetWhileFocused(false)
    }
  }, [])

  return {
    isActive,
    isReset,
    interactionProps: enabled
      ? {
          onPointerDown,
          onClick,
          onKeyDown,
          onFocus,
          onBlur,
        }
      : {},
  }
}
