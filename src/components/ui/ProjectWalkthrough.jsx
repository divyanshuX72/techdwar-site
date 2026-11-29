import { useEffect, useRef, useState } from 'react'
import { Play } from 'lucide-react'
import ImageWrapper from './ImageWrapper'

export default function ProjectWalkthrough({ poster, src, alt, caption }) {
  const [state, setState] = useState('poster')
  const video = useRef(null)
  const trigger = useRef(null)

  useEffect(() => {
    if (state === 'failed') trigger.current?.focus({ preventScroll: true })
    if (state !== 'playing') return
    const player = video.current
    player.focus({ preventScroll: true })
    // Browsers that require a second gesture still expose their native play control.
    player.play().catch(() => {})
  }, [state])

  return (
    <figure className="client-media">
      <div className="walkthrough-stage">
        {state === 'playing' ? (
          <video ref={video} src={src} poster={poster} controls playsInline muted tabIndex={0}
            aria-label="Apna Dental Clinic website walkthrough" onError={() => setState('failed')} />
        ) : (
          <>
            <ImageWrapper src={poster} alt={alt} interactive reveal />
            <button className="walkthrough-play" type="button" ref={trigger} onClick={() => setState('playing')}>
              <Play size={17} aria-hidden="true" />
              {state === 'failed' ? 'Retry website walkthrough' : 'Watch website walkthrough'}
            </button>
          </>
        )}
      </div>
      <figcaption>{caption}
        {state === 'failed' && <span role="status"> · The video couldn’t load. You can retry or view the project source.</span>}
      </figcaption>
    </figure>
  )
}
