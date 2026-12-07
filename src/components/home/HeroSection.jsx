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
      {/* Full-width HD background slideshow (desktop) */}
      <div className="absolute inset-0 hidden overflow-hidden md:block">
        <motion.div style={{ y: imgY, scale: imgScale }} className="absolute inset-0 will-change-transform">
          <AnimatePresence mode="sync">
            <motion.img
              key={i}
              src={SLIDES[i].src}
              alt={SLIDES[i].alt}
              width="1920"
              height="1080"
              decoding="async"
              fetchpriority={i === 0 ? 'high' : 'auto'}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2 }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>
        </motion.div>

        {/* Poori image par halka 5% black */}
        <div className="absolute inset-0 bg-black/5" />

        {/* Left side (text ke piche) normal opacity black effect */}
        <div className="absolute inset-y-0 left-0 w-[65%] bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
      </div>

      {/* Content */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="wrap relative flex min-h-[460px] flex-col justify-center pb-10 md:min-h-[540px]"
      >
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-3 text-xl font-bold text-ember drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]"
        >
          Hello! We are Kowley Polymers
        </motion.p>

        <h1 className="max-w-2xl text-3xl leading-[1.05] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)] sm:text-5xl lg:text-6xl">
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
          className="mt-6 flex flex-wrap gap-4"
        >
          <Link to="/products" className="btn btn-primary !px-8 uppercase">
            Explore products <ArrowUpRight size={16} />
          </Link>
          <Link
            to="/contact"
            className="btn btn-outline uppercase !border-white/60 !text-white hover:!bg-white hover:!text-black"
          >
            Contact us
          </Link>
        </motion.div>

        {/* Slide indicators */}
        <div className="mt-7 flex gap-2">
          {SLIDES.map((_, k) => (
            <button
              key={k}
              aria-label={`Slide ${k + 1}`}
              onClick={() => setI(k)}
              className={`h-1.5 transition-all ${k === i ? 'w-10 bg-ember' : 'w-5 bg-white/30'}`}
            />
          ))}
        </div>
      </motion.div>

      {/* Mobile image strip */}
      <div className="relative md:hidden">
        <img src={SLIDES[i].src} alt="" aria-hidden="true" className="h-32 w-full object-cover" />
        <div className="absolute inset-0 bg-black/5" />
      </div>
    </section>
  )
}