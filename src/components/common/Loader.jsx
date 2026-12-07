import { useEffect, useState } from 'react'
import { AnimatePresence, animate, motion } from 'framer-motion'
import LogoParticles from '../animations/LogoParticles'

const NAME = 'Kowley Polymers'
const EASE = [0.76, 0, 0.24, 1]

export default function Loader() {
  const [on, setOn] = useState(true)
  const [pct, setPct] = useState(0)

  // progress 0 -> 100, phir loader band
  useEffect(() => {
    const controls = animate(0, 100, {
      duration: 1.6,
      ease: 'easeInOut',
      onUpdate: (v) => setPct(Math.round(v)),
      onComplete: () => setTimeout(() => setOn(false), 250),
    })
    return () => controls.stop()
  }, [])

  // loader ke dauraan scroll lock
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
            className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ember/10 blur-3xl"
          />

          {/* Subtle grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />

          {/* Content */}
          <motion.div
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="relative flex flex-col items-center px-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              <LogoParticles className="mx-auto h-36 w-36 sm:h-40 sm:w-40" />
            </motion.div>

            {/* Company name - letter by letter */}
            <h1
              aria-label={NAME}
              className="mt-4 flex overflow-hidden text-xl font-bold uppercase tracking-[0.25em] text-navy sm:text-2xl"
            >
              {NAME.split('').map((ch, i) => (
                <motion.span
                  key={i}
                  aria-hidden="true"
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{
                    delay: 0.3 + i * 0.04,
                    duration: 0.6,
                    ease: EASE,
                  }}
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
              className="mt-2 text-xs font-medium uppercase tracking-[0.3em] text-ink/50"
            >
              PE &amp; LDPE Powders
            </motion.p>

            {/* Progress */}
            <div className="mt-8 w-56 sm:w-64">
              <div className="h-[3px] w-full overflow-hidden bg-navy/10">
                <div
                  className="h-full bg-logo-grad"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <p className="mt-2 text-right text-xs font-semibold tabular-nums text-navy/70">
                {pct}%
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}