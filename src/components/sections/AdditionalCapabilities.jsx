import ActionLabel from '@/components/ui/ActionLabel'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { additionalCapabilities } from '@/data/servicesEditorial'
import { staggerContainer, staggerChild } from '@/animations/presets'

/**
 * AdditionalCapabilities — Compact secondary section for remaining
 * active catalogue capabilities (Cloud Solutions and Digital Transformation).
 */
export default function AdditionalCapabilities() {
  const reduced = useReducedMotion()

  return (
    <section className="additional-capabilities container-max" aria-labelledby="additional-title">
      <div className="additional-inner">
        <h2 id="additional-title" className="additional-capabilities-title">
          Additional capabilities
        </h2>
        <motion.div
          className="additional-grid"
          initial={reduced ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          variants={staggerContainer(0.08)}
        >
          {additionalCapabilities.map((cap) => (
            <motion.article
              key={cap.id}
              id={cap.id}
              className="additional-card"
              variants={staggerChild}
            >
              <h3>{cap.name}</h3>
              <p>{cap.summary}</p>
              <Link
                to={`/contact?intent=consultation&service=${cap.service}`}
                state={{ source: '/services' }}
                className="additional-card-link"
              >
                <ActionLabel sweep="outline">Discuss {cap.name.toLowerCase()}</ActionLabel>
              </Link>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
