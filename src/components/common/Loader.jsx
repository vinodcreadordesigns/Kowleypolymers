import { useEffect, useState } from 'react'
import { AnimatePresence, animate, motion } from 'framer-motion'
import LogoParticles from '../animations/LogoParticles'

const NAME = 'Kowley Polymers'
const EASE = [0.76, 0, 0.24, 1]

export default function Loader() {
  const [on, setOn] = useState(true)
  const [pct, setPct] = useState(0)

  // progress 0 -> 100, then hide the loader
  useEffect(() => {
    let timer
    const controls = animate(0, 100, {
      duration: 1.6,
      ease: 'easeInOut',
      onUpdate: (v) => setPct(Math.round(v)),
      onComplete: () => {
        timer = setTimeout(() => setOn(false), 250)
      },
    })
    return () => {
      controls.stop()
      clearTimeout(timer)
    }
  }, [])

  // lock page scroll while loading
  useEffect(() => {
    if (!on) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [on])

  return (
    <AnimatePresence>
      {on && (
        <motion.div
          key="loader"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.8, ease: EASE }}
          className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-white"
        >
          {/* Soft glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ember/10 blur-3xl"
          />

          {/* Content: sizes use vmin, so they fit both width and height */}
          <motion.div
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="relative flex w-full flex-col items-center px-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              <LogoParticles className="mx-auto h-[clamp(7rem,34vmin,16rem)] w-[clamp(7rem,34vmin,16rem)]" />
            </motion.div>

            {/* Company name, letter by letter.
                pl matches the letter spacing to keep the text centered */}
            <h1
              aria-label={NAME}
              className="mt-[clamp(0.75rem,2.5vmin,1.5rem)] flex justify-center overflow-hidden whitespace-nowrap pl-[0.18em] text-[length:clamp(1rem,4.5vmin,3rem)] font-bold uppercase leading-tight tracking-[0.18em] text-navy"
            >
              {NAME.split('').map((ch, i) => (
                <motion.span
                  key={i}
                  aria-hidden="true"
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.3 + i * 0.04, duration: 0.6, ease: EASE }}
                  className="inline-block"
                >
                  {ch === ' ' ? '\u00A0' : ch}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="mt-2 pl-[0.25em] text-center text-[length:clamp(0.625rem,1.8vmin,1.125rem)] font-medium uppercase tracking-[0.25em] text-ink/50"
            >
              PE &amp; LDPE Powders
            </motion.p>

            {/* Progress */}
            <div className="mt-[clamp(1.25rem,4vmin,2.5rem)] w-[clamp(12rem,50vmin,26rem)]">
              <div
                role="progressbar"
                aria-label="Loading"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={pct}
                className="h-[clamp(3px,0.5vmin,6px)] w-full overflow-hidden bg-navy/10"
              >
                <div className="h-full bg-logo-grad" style={{ width: `${pct}%` }} />
              </div>
              <p className="mt-2 text-right text-[length:clamp(0.75rem,1.8vmin,1.125rem)] font-semibold tabular-nums text-navy/70">
                {pct}%
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}