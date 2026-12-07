import { CheckCircle2, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import AnimatedSection from '../animations/AnimatedSection'
import ImageReveal from '../animations/ImageReveal'
import { Stagger, StaggerItem } from '../animations/Stagger'
import Eyebrow from '../common/Eyebrow'

const PTS = [
  'Manufacturing since 1990',
  'PE & LDPE powders',
  'Coating & molding grades',
  'Customer-oriented approach',
]

export default function AboutPreview() {
  return (
    <section className="section !py-12 lg:!py-16">
      <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
        {/* Image */}
        <div className="relative mx-auto w-full max-w-md py-6 pl-6 pr-6">
          {/* Gradient offset shape (slow float) */}
          <motion.div
            aria-hidden="true"
            className="absolute bottom-0 left-0 h-[75%] w-[75%] bg-logo-grad opacity-90"
            animate={{ y: [0, -10, 0], x: [0, 6, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Dotted pattern */}
          <motion.div
            aria-hidden="true"
            className="absolute right-0 top-0 h-28 w-28 text-ember/40"
            style={{
              backgroundImage:
                'radial-gradient(currentColor 2px, transparent 2px)',
              backgroundSize: '14px 14px',
            }}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Main image */}
          <ImageReveal className="relative overflow-hidden shadow-2xl">
            <img
              src="/images/company/factory.png"
              alt="Kowley Polymers factory"
              width="700"
              height="525"
              className="aspect-[4/3] w-full scale-[1.08] object-cover transition-transform duration-700 hover:scale-[1.15]"
            />
          </ImageReveal>
        </div>

        {/* Content */}
        <AnimatedSection variant="right">
          <Eyebrow>About us</Eyebrow>
          <h2 className="h-lg">
            Trusted polymer powder manufacturing since 1990.
          </h2>
          <p className="mt-4 text-base text-ink/70">
            Kowley Polymers Pvt. Ltd. is based in Talegaon Dabhade, near Pune.
            We manufacture and supply polyethylene (PE) and low-density
            polyethylene (LDPE) powders for coating and molding applications.
          </p>

          <Stagger className="mt-6 grid gap-3 sm:grid-cols-2">
            {PTS.map((p) => (
              <StaggerItem key={p}>
                <div className="flex items-center gap-2.5 text-base font-medium text-navy">
                  <CheckCircle2 size={20} className="shrink-0 text-ember" />
                  {p}
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <div className="mt-8">
            <Link
              to="/about/our-story"
              className="btn btn-primary !px-7 uppercase"
            >
              Read our story <ArrowUpRight size={16} />
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}