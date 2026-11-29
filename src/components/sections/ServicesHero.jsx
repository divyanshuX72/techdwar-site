import ActionLabel from '@/components/ui/ActionLabel'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { NAV_CTA } from '@/constants/navigation'
import { easing } from '@/animations/presets'

const lineReveal = {
  hidden: { y: '104%' },
  visible: (index) => ({
    y: 0,
    transition: { duration: 0.52, delay: index * 0.08, ease: easing.outExpo },
  }),
}

const fadeRise = {
  hidden: { opacity: 0, y: 12 },
  visible: (delay) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.44, delay, ease: easing.outQuart },
  }),
}

/**
 * ServicesHero — Centered editorial hero introducing TechDwar's services.
 * Two-line headline reveals sequentially, followed by supporting copy and actions.
 * Compact height keeps the opening of the first service panel visible on laptop viewports.
 */
export default function ServicesHero() {
  const reduced = useReducedMotion()

  return (
    <section className="services-hero container-max" aria-labelledby="services-hero-heading">
      <div className="services-hero-inner">
        <p className="services-hero-eyebrow">Services</p>

        <motion.h1
          id="services-hero-heading"
          className="services-hero-headline"
          initial={reduced ? false : 'hidden'}
          animate="visible"
        >
          <span className="heading-mask">
            <motion.span className="heading-line" variants={lineReveal} custom={0}>
              Software built around
            </motion.span>
          </span>
          <span className="heading-mask">
            <motion.span className="heading-line heading-line-quiet" variants={lineReveal} custom={1}>
              your business.
            </motion.span>
          </span>
        </motion.h1>

        <motion.p
          className="services-hero-summary"
          initial={reduced ? false : 'hidden'}
          animate="visible"
          variants={fadeRise}
          custom={0.22}
        >
          We build custom software, websites and mobile apps, automate everyday work,
          and help businesses bring their services to market.
        </motion.p>

        <motion.div
          className="services-hero-actions"
          initial={reduced ? false : 'hidden'}
          animate="visible"
          variants={fadeRise}
          custom={0.3}
        >
          <Link
            to={NAV_CTA.href}
            state={{ source: '/services' }}
            className="services-btn-primary"
          >
            <ActionLabel sweep="solid">Discuss your project</ActionLabel>
          </Link>
          <a href="#enterprise-software" className="services-btn-secondary">
            <ActionLabel sweep="outline">Explore services</ActionLabel>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
