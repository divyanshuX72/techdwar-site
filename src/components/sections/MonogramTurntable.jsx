import { useEffect, useId, useRef } from 'react'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { homepagePhoto } from '@/data/media'

// Front-face coordinates are traced in the approved artwork's 1448 × 1086 space.
const sceneWidth = 1448
const sceneHeight = 1086
const halfDepth = 54
const turnDuration = 16000

function arc(start, control1, control2, end) {
  return Array.from({ length: 36 }, (_, index) => {
    const t = (index + 1) / 36
    const u = 1 - t
    return start.map((value, axis) =>
      u ** 3 * value + 3 * u ** 2 * t * control1[axis] +
      3 * u * t ** 2 * control2[axis] + t ** 3 * end[axis])
  })
}

const pieces = [
  { center: 500, metal: [220, 213, 197], outline: [
    [254, 135], [880, 135], [815, 276], [577, 276], [577, 935],
    [438, 935], [438, 276], [186, 276],
  ] },
  { center: 740, metal: [220, 213, 197], outline: [
    [675, 408], [807, 408], [807, 935], [675, 935],
  ] },
  { center: 1050, metal: [201, 158, 83], outline: [
    [920, 136], ...arc([920, 136], [1120, 143], [1255, 323], [1255, 535]),
    ...arc([1255, 535], [1255, 748], [1114, 935], [921, 935]),
    [810, 935], [810, 802], [918, 802],
    ...arc([918, 802], [1053, 802], [1144, 677], [1144, 536]),
    ...arc([1144, 536], [1144, 391], [1041, 279], [912, 279]),
    [851, 279],
  ] },
]

// Reuse the turntable geometry to crop the static light-theme poster too.
const posterOutline = pieces.map(({ outline }) =>
  'M' + outline.map(([x, y]) => `${x / sceneWidth},${y / sceneHeight}`).join(' ') + 'Z'
).join(' ')

function polygon(ctx, points) {
  ctx.beginPath()
  ctx.moveTo(...points[0])
  for (const point of points.slice(1)) ctx.lineTo(...point)
  ctx.closePath()
}

function drawFrame(ctx, artwork, angle) {
  const c = Math.cos(angle)
  const s = Math.sin(angle)
  const scale = ctx.canvas.width / sceneWidth
  ctx.setTransform(scale, 0, 0, scale, 0, 0)
  ctx.clearRect(0, 0, sceneWidth, sceneHeight)
  const project = ([x, y], z) => [
    724 + (x - 724) * c + z * s,
    y + (z * c - (x - 724) * s) * 0.065,
  ]

  // Paint far to near. Each outline has two textured caps and solid side walls.
  const ordered = [...pieces].sort((a, b) => (b.center - a.center) * s)
  for (const { outline, metal } of ordered) {
    const walls = []
    outline.forEach((p, index) => {
      const q = outline[(index + 1) % outline.length]
      const dx = q[0] - p[0]
      const dy = q[1] - p[1]
      const length = Math.hypot(dx, dy)
      const nx = dy / length
      const ny = -dx / length
      if (-nx * s - ny * 0.065 <= 0) return
      const light = 0.62 + 0.32 * (-nx * c - ny) + 0.2 * Math.abs(nx * s) ** 8
      walls.push({
        depth: -(p[0] + q[0]) * s / 2,
        color: 'rgb(' + metal.map(v => Math.round(v * light)).join(' ') + ')',
        points: [project(p, -halfDepth), project(q, -halfDepth), project(q, halfDepth), project(p, halfDepth)],
      })
    })
    for (const wall of walls.sort((a, b) => a.depth - b.depth)) {
      polygon(ctx, wall.points)
      ctx.fillStyle = ctx.strokeStyle = wall.color
      ctx.fill()
      ctx.lineWidth = 0.8
      ctx.stroke()
    }
    if (Math.abs(c) < 0.0001) continue
    const origin = project([0, 0], c > 0 ? halfDepth : -halfDepth)
    ctx.save()
    ctx.transform(c, -s * 0.065, 0, 1, ...origin)
    polygon(ctx, outline)
    ctx.clip()
    ctx.drawImage(artwork, 0, 0, sceneWidth, sceneHeight)
    ctx.fillStyle = `rgba(18, 14, 11, ${(1 - Math.abs(c)) * 0.32})`
    ctx.fillRect(0, 0, sceneWidth, sceneHeight)
    ctx.restore()
  }
}

export default function MonogramTurntable() {
  const clipId = useId()
  const poster = useRef(null)
  const canvas = useRef(null)
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')

  useEffect(() => {
    const surface = canvas.current
    const stage = surface.parentElement
    const image = poster.current
    const ctx = surface.getContext('2d')
    if (!ctx) return
    let visible = false
    let frame = 0
    const fullTurn = 2 * Math.PI
    let angle = 0
    let pointerId = null
    let previousX = 0
    let manuallyTurned = false
    let last = null
    function render(now) {
      const autoplay = !reduced && pointerId === null
      if (autoplay && last !== null) angle += (now - last) * fullTurn / turnDuration
      last = now
      drawFrame(ctx, image, angle % fullTurn)
      surface.hidden = false
      if (autoplay) frame = requestAnimationFrame(render)
    }
    function update() {
      cancelAnimationFrame(frame)
      last = null
      if (visible && !document.hidden && image.complete && image.naturalWidth && (!reduced || manuallyTurned)) {
        frame = requestAnimationFrame(render)
      }
    }
    function start(event) {
      if (!event.isPrimary || (event.type === 'pointerenter' && event.pointerType !== 'mouse')) return
      pointerId = event.pointerId
      previousX = event.clientX
      if (event.type === 'pointerdown' && event.pointerType !== 'mouse') {
        stage.setPointerCapture(pointerId)
      }
      update()
    }
    function move(event) {
      if (event.pointerId !== pointerId) return
      const distance = event.clientX - previousX
      previousX = event.clientX
      if (!distance) return
      angle += distance / stage.clientWidth * fullTurn
      manuallyTurned = true
      update()
    }
    function end(event) {
      if (event.pointerId !== pointerId) return
      if (event.type === 'pointerup' && event.pointerType === 'mouse') return
      pointerId = null
      update()
    }
    function resetPointer() {
      pointerId = null
      update()
    }
    const listeners = new AbortController()
    const options = { signal: listeners.signal }
    stage.addEventListener('pointerenter', start, options)
    stage.addEventListener('pointerdown', start, options)
    stage.addEventListener('pointermove', move, options)
    for (const type of ['pointerleave', 'pointerup', 'pointercancel', 'lostpointercapture']) {
      stage.addEventListener(type, end, options)
    }
    window.addEventListener('blur', resetPointer, options)
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    const resize = new ResizeObserver(([entry]) => {
      const width = Math.max(1, Math.round(entry.contentRect.width * Math.min(devicePixelRatio, 2)))
      surface.width = width
      surface.height = Math.round(width * sceneHeight / sceneWidth)
      update()
    })
    resize.observe(surface.parentElement)
    intersection.observe(surface.parentElement)
    image.addEventListener('load', update)
    document.addEventListener('visibilitychange', resetPointer, options)
    return () => {
      cancelAnimationFrame(frame)
      intersection.disconnect()
      resize.disconnect()
      image.removeEventListener('load', update)
      listeners.abort()
      surface.hidden = true
    }
  }, [reduced])

  return (
    <div className="hero-monogram" style={{ '--poster-clip': `url("#${clipId}")` }}>
      <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: 'absolute' }}>
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox"><path d={posterOutline} /></clipPath>
        </defs>
      </svg>
      <img {...homepagePhoto.monogram} ref={poster} fetchPriority="high" draggable={false}
        sizes="(max-width: 51rem) 92vw, (max-width: 90rem) 48vw, 680px" />
      <canvas ref={canvas} aria-hidden="true" hidden />
    </div>
  )
}
