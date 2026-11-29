import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { googleReviews } from '@/data/googleReviews'

const reviews = googleReviews.filter(review => review.stars === 5)

export default function HomeReviews() {
  const region = useRef(null)
  const visible = useInView(region)
  const [index, setIndex] = useState(0)
  const [pageVisible, setPageVisible] = useState(() => !document.hidden)
  const auto = visible && pageVisible && reviews.length > 1

  useEffect(() => {
    const update = () => setPageVisible(!document.hidden)
    document.addEventListener('visibilitychange', update)
    return () => document.removeEventListener('visibilitychange', update)
  }, [])
  useEffect(() => {
    if (!auto) return
    const timer = window.setInterval(() => setIndex(i => (i + 1) % reviews.length), 6500)
    return () => window.clearInterval(timer)
  }, [auto])

  if (!reviews.length) return null
  const review = reviews[index]
  return (
    <section className="home-reviews" ref={region} aria-label="Selected Google reviews">
      <p className="review-source">Highlights from Google reviews</p>
      <div aria-live="off">
        <figure key={review.name} className="review-slide">
          <span className="review-stars" aria-label={review.stars + ' out of 5 stars'} role="img">{'★'.repeat(review.stars)}</span>
          <p>{review.summary}</p>
          <figcaption>
            <span className="review-initial" aria-hidden="true">{review.name === 'AK' ? 'AK' : review.name[0]}</span>
            <span className="review-person">
              <strong>{review.name}</strong>
              <small>On {review.topic}</small>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
