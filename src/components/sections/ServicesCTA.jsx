import ActionLabel from '@/components/ui/ActionLabel'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { NAV_CTA } from '@/constants/navigation'
import RevealHeading from '@/components/ui/RevealHeading'
import { easing } from '@/animations/presets'

const fadeRise = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.46, delay: 0.1, ease: easing.outQuart },
  },
}

/**
 * ServicesCTA — Compact closing call-to-action on the Services page.
 */
export default function ServicesCTA() {
  const reduced = useReducedMotion()

  return (
    <section className="services-cta container-max" aria-labelledby="services-cta-heading">
      <div className="services-cta-card">
        <div className="services-cta-content">
        <RevealHeading as="h2" id="services-cta-heading" className="services-cta-headline">
          What would you like to build or improve?
        </RevealHeading>

        <motion.div
          initial={reduced ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeRise}
        >
          <p className="services-cta-copy">
            Tell us about the task, the people involved and the result you need.
          </p>

          <Link
            to={NAV_CTA.href}
            state={{ source: '/services' }}
            className="services-btn-primary services-cta-button"
          >
            <ActionLabel sweep="solid">Book a Consultation</ActionLabel>
          </Link>
        </motion.div>
        </div>
      </div>
    </section>
  )
}
