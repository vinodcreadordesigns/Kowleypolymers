import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const SLIDES = [
  { src: '/images/company/hero1.png', alt: 'Kowley Polymers factory entrance' },
  { src: '/images/company/gate.png', alt: 'Rotational molding machinery' },
  { src: '/images/company/signboard.png', alt: 'Coloured thermoplastic powders' },
]

export default function HeroSection() {
  const [i, setI] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % SLIDES.length), 5500)
    return () => clearInterval(t)
  }, [])

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-30%'])
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section ref={ref} className="relative overflow-hidden bg-black pt-20 md:pt-24">
      {/* Background slideshow: mobile + tablet + laptop + desktop */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          style={{ y: imgY, scale: imgScale }}
          className="absolute inset-0 will-change-transform"
        >
          <AnimatePresence mode="sync">
            <motion.img
              key={i}
              src={SLIDES[i].src}
              alt={SLIDES[i].alt}
              width="1920"
              height="1080"
              decoding="async"
              fetchPriority={i === 0 ? 'high' : 'auto'}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2 }}
              className="absolute inset-0 h-full w-full object-cover object-[65%_center] md:object-center"
            />
          </AnimatePresence>
        </motion.div>

        {/* Mobile: poori image par thoda dark overlay taaki text padha jaye */}
        <div className="absolute inset-0 bg-black/55 md:bg-black/5" />

        {/* Tablet / laptop / desktop: left side gradient (text ke piche) */}
        <div className="absolute inset-y-0 left-0 hidden w-[75%] bg-gradient-to-r from-black/70 via-black/40 to-transparent md:block lg:w-[65%]" />

        {/* Mobile: neeche se halka gradient */}
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent md:hidden" />
      </div>

      {/* Content */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="wrap relative flex min-h-[520px] flex-col justify-center px-4 py-10 sm:min-h-[560px] sm:px-6 md:min-h-[600px] lg:min-h-[640px] xl:min-h-[720px]"
      >
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-3 text-base font-bold text-ember drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)] sm:text-lg md:text-xl"
        >
          Hello! We are Kowley Polymers
        </motion.p>

        <h1 className="max-w-xs text-[1.75rem] leading-[1.1] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)] min-[400px]:max-w-md sm:max-w-xl sm:text-5xl md:max-w-2xl lg:text-6xl xl:max-w-3xl xl:text-7xl">
          {[
            ['ENGINEERING QUALITY.', 800],
            ['DELIVERING PERFORMANCE.', 200],
          ].map(([l, w], k) => (
            <span key={k} className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                style={{ fontWeight: w }}
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ delay: 0.35 + k * 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                {l}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-6 flex w-full max-w-xs flex-col gap-3 sm:mt-8 sm:max-w-none sm:flex-row sm:gap-4"
        >
          <Link
            to="/products"
            className="btn btn-primary w-full justify-center !px-6 uppercase sm:w-auto sm:!px-8"
          >
            Explore products <ArrowUpRight size={16} />
          </Link>
          <Link
            to="/contact"
            className="btn btn-outline w-full justify-center uppercase !border-white/60 !text-white hover:!bg-white hover:!text-black sm:w-auto"
          >
            Contact us
          </Link>
        </motion.div>

        {/* Slide indicators (touch-friendly) */}
        <div className="mt-6 flex gap-2 sm:mt-8">
          {SLIDES.map((_, k) => (
            <button
              key={k}
              aria-label={`Slide ${k + 1}`}
              onClick={() => setI(k)}
              className="flex h-6 items-center"
            >
              <span
                className={`block h-1.5 transition-all ${
                  k === i ? 'w-10 bg-ember' : 'w-5 bg-white/30'
                }`}
              />
            </button>
          ))}
        </div>
      </motion.div>
    </section>
  )
}