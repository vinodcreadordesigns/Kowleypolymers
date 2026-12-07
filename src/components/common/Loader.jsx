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
          className="fixed inset-0 z-[100] grid h-[100dvh] place-items-center overflow-hidden bg-white"
        >
          {/* Soft glow (screen ke hisaab se size) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ember/10 blur-3xl sm:h-80 sm:w-80 md:h-[420px] md:w-[420px] lg:h-[480px] lg:w-[480px]"
          />

          {/* Content */}
          <motion.div
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="relative flex w-full max-w-full flex-col items-center px-4 sm:px-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              <LogoParticles className="mx-auto h-28 w-28 min-[400px]:h-32 min-[400px]:w-32 sm:h-40 sm:w-40 md:h-44 md:w-44 lg:h-48 lg:w-48" />
            </motion.div>

            {/* Company name - letter by letter */}
            <h1
              aria-label={NAME}
              className="mt-4 flex max-w-full justify-center overflow-hidden text-base font-bold uppercase tracking-[0.15em] text-navy min-[400px]:text-lg min-[400px]:tracking-[0.2em] sm:mt-5 sm:text-2xl sm:tracking-[0.25em] md:text-3xl lg:text-4xl"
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
              className="mt-2 text-[10px] font-medium uppercase tracking-[0.25em] text-ink/50 sm:text-xs sm:tracking-[0.3em] md:text-sm"
            >
              PE &amp; LDPE Powders
            </motion.p>

            {/* Progress */}
            <div className="mt-6 w-48 min-[400px]:w-56 sm:mt-8 sm:w-64 md:w-72 lg:w-80">
              <div className="h-[3px] w-full overflow-hidden bg-navy/10 md:h-1">
                <div
                  className="h-full bg-logo-grad"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <p className="mt-2 text-right text-xs font-semibold tabular-nums text-navy/70 sm:text-sm">
                {pct}%
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}