import { Link } from 'react-router-dom'
import { ArrowUpRight, Award, CalendarCheck, ShieldCheck, Package } from 'lucide-react'
import CounterAnimation from '../animations/CounterAnimation'
import AnimatedSection from '../animations/AnimatedSection'
import Eyebrow from '../common/Eyebrow'
import { PRODUCTS } from '../../data/products'

// Only verified figures.
const STATS = [
  { to: new Date().getFullYear() - 1990, suffix: '+', label: 'Years of experience', icon: Award },
  { to: 1990, label: 'Year established', icon: CalendarCheck },
  { to: 100, suffix: '%', label: 'Quality focus', icon: ShieldCheck },
  { to: PRODUCTS.length, label: 'Powder products', icon: Package },
]

export default function Statistics() {
  return (
    <section className="relative overflow-hidden bg-mist py-14 md:py-20">
      {/* subtle background accent */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 bg-navy/[0.04] [clip-path:polygon(100%_0,100%_100%,0_0)]" />

      <div className="wrap relative">
        {/* Heading row */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <AnimatedSection>
            <Eyebrow>Company expertise</Eyebrow>
            <h2 className="h-lg max-w-xl">Experience that shows in every batch</h2>
          </AnimatedSection>

          <Link to="/contact" className="btn btn-primary uppercase">
            Request a quote <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {STATS.map((s, i) => {
            const Icon = s.icon
            return (
              <AnimatedSection
                key={s.label}
                variant="zoom"
                delay={i * 0.12}
                className="group relative overflow-hidden border border-navy/10 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl md:p-8"
              >
                <span className="grid h-12 w-12 place-items-center bg-navy text-white transition group-hover:bg-ember">
                  <Icon size={22} />
                </span>

                <p className="mt-6 text-4xl font-extrabold leading-none text-navy sm:text-5xl">
                  <CounterAnimation to={s.to} suffix={s.suffix} />
                </p>

                <p className="mt-3 text-sm font-medium uppercase tracking-wide text-ink/60">
                  {s.label}
                </p>

                {/* bottom accent line */}
                <span className="absolute bottom-0 left-0 h-1 w-12 bg-ember transition-all duration-500 group-hover:w-full" />
              </AnimatedSection>
            )
          })}
        </div>
      </div>
    </section>
  )
}