import { motion, useReducedMotion } from 'framer-motion'
import { easing } from '@/animations/presets'
import '@/styles/editorial-motion.css'

const headings = { h1: motion.h1, h2: motion.h2 }
const lineReveal = {
  hidden: { y: '102%' },
  visible: (index) => ({
    y: 0,
    transition: { duration: 0.54, delay: index * 0.075, ease: easing.outExpo },
  }),
}

export default function RevealHeading({ as = 'h1', lines, children, ...props }) {
  const Heading = headings[as]
  const reduced = useReducedMotion()
  return (
    <Heading {...props} initial={reduced ? false : 'hidden'} whileInView="visible" viewport={{ once: true, amount: 0.15 }}>
      {(lines ?? [children]).map((line, index) => (
        <span className="heading-mask" key={index}>
          <motion.span className="heading-line" variants={lineReveal} custom={index}>
            {index > 0 && ' '}{line}
          </motion.span>
        </span>
      ))}
    </Heading>
  )
}
