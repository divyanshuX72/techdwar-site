import { Children, cloneElement, isValidElement, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  WAVE_SETTLE_DELAY_MS,
  easing,
  getWaveCharDelay,
  getWaveGlowDelayMs,
  waveCharVariants,
} from '@/animations/presets'
import '@/styles/editorial-motion.css'

const headings = { h1: motion.h1, h2: motion.h2 }
const lineReveal = {
  hidden: { y: '102%' },
  visible: (index) => ({
    y: 0,
    transition: { duration: 0.54, delay: index * 0.075, ease: easing.outExpo },
  }),
}

function extractNodeText(node) {
  if (node == null || typeof node === 'boolean') return ''
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(extractNodeText).join('')
  if (isValidElement(node)) return extractNodeText(node.props.children)
  return ''
}

function buildSentenceText(rawLines) {
  return rawLines
    .map((line) => extractNodeText(line).trim())
    .filter(Boolean)
    .join(' ')
}

/**
 * Recursively tokenizes React nodes into word and space tokens while preserving
 * inline wrappers (e.g. `<em>`) so italic typography and colours are retained.
 */
function tokenizeLineNodes(node, wrapElement = null) {
  if (node == null || typeof node === 'boolean') return []

  if (typeof node === 'string' || typeof node === 'number') {
    const parts = String(node).split(/(\s+)/)
    const tokens = []

    for (const part of parts) {
      if (!part) continue
      if (/^\s+$/.test(part)) {
        tokens.push({ type: 'space', text: ' ' })
      } else {
        tokens.push({
          type: 'word',
          chars: Array.from(part),
          wrapElement,
        })
      }
    }
    return tokens
  }

  if (Array.isArray(node)) {
    return node.flatMap((child) => tokenizeLineNodes(child, wrapElement))
  }

  if (isValidElement(node)) {
    const nextWrapper = (children) =>
      cloneElement(node, { className: node.props.className }, children)
    const composedWrapper = wrapElement
      ? (children) => wrapElement(nextWrapper(children))
      : nextWrapper
    return Children.toArray(node.props.children).flatMap((child) =>
      tokenizeLineNodes(child, composedWrapper)
    )
  }

  return []
}

function prepareWaveLines(rawLines) {
  let charIndex = 0
  let wordIndex = 0

  const tokenizedLines = rawLines.map((line) => {
    const tokens = tokenizeLineNodes(line)
    return tokens.map((token) => {
      if (token.type === 'space') return token

      const currentWordIndex = wordIndex++
      const indexedChars = token.chars.map((char) => ({
        char,
        charIndex: charIndex++,
        wordIndex: currentWordIndex,
      }))
      return { ...token, indexedChars }
    })
  })

  return { tokenizedLines, totalChars: charIndex }
}

function WaveHeadingContent({
  as = 'h1',
  immediate = false,
  waveDelay,
  rawLines,
  ...props
}) {
  const Heading = headings[as]
  const [waveActive, setWaveActive] = useState(false)
  const entranceCompletedRef = useRef(false)
  const settleTimerRef = useRef(null)

  useEffect(() => () => {
    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current)
    }
  }, [])

  const { tokenizedLines, totalChars } = prepareWaveLines(rawLines)
  const sentence = buildSentenceText(rawLines)
  const baseDelay = waveDelay ?? (immediate ? 0.05 : 0.025)
  const triggerProps = immediate
    ? { initial: 'hidden', animate: 'visible' }
    : { initial: 'hidden', whileInView: 'visible', viewport: { once: true, amount: 0.2 } }

  function handleLastCharComplete(definition) {
    if (definition !== 'visible' || entranceCompletedRef.current) return
    entranceCompletedRef.current = true
    settleTimerRef.current = window.setTimeout(() => {
      setWaveActive(true)
    }, WAVE_SETTLE_DELAY_MS)
  }

  return (
    <Heading {...props} {...triggerProps}>
      <span className="sr-only">{sentence}</span>
      <span className="heading-wave-visual" aria-hidden="true">
        {tokenizedLines.map((tokens, lineIdx) => (
          <span className="heading-wave-line" key={lineIdx}>
            {tokens.map((token, tokenIdx) => {
              if (token.type === 'space') {
                return <span key={`s-${tokenIdx}`}> </span>
              }

              const wordContent = (
                <span className="heading-wave-word">
                  {token.indexedChars.map(({ char, charIndex, wordIndex }) => {
                    const isLastChar = charIndex === totalChars - 1
                    const glowDelayMs = getWaveGlowDelayMs({ charIndex, totalChars })
                    return (
                      <motion.span
                        key={charIndex}
                        className="heading-wave-char"
                        data-wave-active={waveActive ? 'true' : undefined}
                        style={waveActive ? { '--wave-delay': `${glowDelayMs}ms` } : undefined}
                        variants={waveCharVariants}
                        custom={getWaveCharDelay({
                          charIndex,
                          wordIndex,
                          totalChars,
                          baseDelay,
                        })}
                        onAnimationComplete={isLastChar ? handleLastCharComplete : undefined}
                      >
                        {char}
                      </motion.span>
                    )
                  })}
                </span>
              )

              return token.wrapElement
                ? <span key={`w-${tokenIdx}`} className="heading-wave-em-wrap">{token.wrapElement(wordContent)}</span>
                : <span key={`w-${tokenIdx}`} className="heading-wave-word-slot">{wordContent}</span>
            })}
          </span>
        ))}
      </span>
    </Heading>
  )
}

export default function RevealHeading({
  as = 'h1',
  variant = 'line',
  immediate = false,
  waveDelay,
  lines,
  children,
  ...props
}) {
  const Heading = headings[as]
  const reduced = useReducedMotion()
  const rawLines = lines ?? [children]

  if (variant === 'wave') {
    if (reduced) {
      const StaticHeading = as
      return (
        <StaticHeading {...props}>
          {rawLines.map((line, index) => (
            <span className="heading-wave-line" key={index}>
              {index > 0 && ' '}{line}
            </span>
          ))}
        </StaticHeading>
      )
    }

    return (
      <WaveHeadingContent
        as={as}
        immediate={immediate}
        waveDelay={waveDelay}
        rawLines={rawLines}
        {...props}
      />
    )
  }

  return (
    <Heading {...props} initial={reduced ? false : 'hidden'} whileInView="visible" viewport={{ once: true, amount: 0.15 }}>
      {rawLines.map((line, index) => (
        <span className="heading-mask" key={index}>
          <motion.span className="heading-line" variants={lineReveal} custom={index}>
            {index > 0 && ' '}{line}
          </motion.span>
        </span>
      ))}
    </Heading>
  )
}
