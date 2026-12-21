import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import { ArrowUpRight, Pause, Play } from 'lucide-react'
import { Link } from 'react-router-dom'

const SLIDES = [
  { src: '/images/company/hero1.png', alt: 'Kowley Polymers factory entrance' },
  { src: '/images/company/gate.png', alt: 'Rotational molding machinery' },
  { src: '/images/company/signboard.png', alt: 'Coloured thermoplastic powders' },
]

const LINES = [
  ['ENGINEERING QUALITY.', 800],
  ['DELIVERING PERFORMANCE.', 200],
]

export default function HeroSection() {
  const [i, setI] = useState(0)
  const [isMobile, setIsMobile] = useState(false)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const ref = useRef(null)
  const touch = useRef(null)
  const reduce = useReducedMotion()

  const go = (step) => setI((n) => (n + step + SLIDES.length) % SLIDES.length)

  // slideshow: timer restarts after every slide change
  useEffect(() => {
    if (paused || hovered || reduce) return
    const t = setTimeout(() => go(1), 5500)
    return () => clearTimeout(t)
  }, [i, paused, hovered, reduce])

  // no parallax on mobile
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const update = () => setIsMobile(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const still = isMobile || reduce
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', still ? '0%' : '15%'])
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, still ? 1 : 1.05])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', still ? '0%' : '-20%'])
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, still ? 1 : 0])

  // swipe left or right to change slide
  const onTouchStart = (e) => {
    touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }
  }
  const onTouchEnd = (e) => {
    if (!touch.current) return
    const dx = e.changedTouches[0].clientX - touch.current.x
    const dy = e.changedTouches[0].clientY - touch.current.y
    touch.current = null
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1)
  }

  return (
    <section
      ref={ref}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      className="relative overflow-hidden bg-black pt-16 sm:pt-20 md:pt-24 lg:pt-28 xl:pt-32"
    >
      {/* Background slideshow */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          style={{ y: imgY, scale: imgScale }}
          className="absolute inset-0 will-change-transform md:-top-[20%] md:h-[120%]"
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
              transition={{ duration: reduce ? 0 : 1.2 }}
              className="absolute inset-0 h-full w-full object-cover object-[65%_center] md:object-center"
            />
          </AnimatePresence>
        </motion.div>

        {/* Overlays so the text stays readable */}
        <div className="absolute inset-0 bg-black/55 md:bg-black/5" />
        <div className="absolute inset-y-0 left-0 hidden w-[80%] bg-gradient-to-r from-black/75 via-black/40 to-transparent md:block lg:w-[65%]" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent md:hidden" />
      </div>

      {/* Content */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="wrap relative flex min-h-[300px] flex-col justify-center px-4 py-6 sm:min-h-[320px] sm:px-6 sm:py-8 lg:min-h-[360px] xl:min-h-[400px]"
      >
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-2 text-sm font-bold text-ember drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)] sm:text-base md:text-lg"
        >
          Hello! We are Kowley Polymers
        </motion.p>

        <h1 className="text-[length:clamp(1.25rem,5.5vw,2rem)] leading-[1.15] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)] md:text-[length:clamp(2rem,3.2vw,3rem)]">
          {LINES.map(([line, weight], k) => (
            <span key={line} className="block overflow-hidden pb-0.5">
              <motion.span
                className="block"
                style={{ fontWeight: weight }}
                initial={reduce ? false : { y: '100%' }}
                animate={{ y: 0 }}
                transition={{
                  delay: 0.35 + k * 0.2,
                  duration: 0.8,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* Buttons */}
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-4 flex flex-wrap gap-3 sm:mt-5"
        >
          <Link
            to="/products"
            className="btn btn-primary min-h-[44px] justify-center !px-4 !py-3 text-xs uppercase sm:!px-6 sm:text-sm md:!px-7"
          >
            Explore products <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <Link
            to="/contact"
            className="btn btn-outline min-h-[44px] justify-center !border-white/60 !px-4 !py-3 text-xs uppercase sm:!px-6 sm:text-sm !text-white hover:!bg-white hover:!text-black md:!px-7"
          >
            Contact us
          </Link>
        </motion.div>

        {/* Slide controls */}
        <div className="mt-2 flex items-center gap-1 sm:mt-3">
          {SLIDES.map((slide, k) => (
            <button
              key={slide.src}
              type="button"
              aria-label={`Show slide ${k + 1}`}
              aria-current={k === i}
              onClick={() => setI(k)}
              className="flex h-11 min-w-[44px] items-center justify-center"
            >
              <span
                className={`block h-1.5 transition-all ${
                  k === i ? 'w-10 bg-ember' : 'w-5 bg-white/40'
                }`}
              />
            </button>
          ))}
          {!reduce && (
            <button
              type="button"
              aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
              onClick={() => setPaused((p) => !p)}
              className="flex h-11 w-11 items-center justify-center text-white/80 hover:text-white"
            >
              {paused ? <Play size={16} /> : <Pause size={16} />}
            </button>
          )}
        </div>
      </motion.div>
    </section>
  )
}