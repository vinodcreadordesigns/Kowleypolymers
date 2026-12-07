import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { INDUSTRIES } from '../../data/industries'
import { Stagger, StaggerItem } from '../animations/Stagger'
import SectionHeading from '../common/SectionHeading'

export default function IndustriesPreview() {
  return (
    <section className="section">
      <div className="wrap">
        <SectionHeading
          title="Industries we serve"
          text="Our powders go into coated, molded and laminated products across many industries."
        />

        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.slice(0, 3).map((x) => (
            <StaggerItem key={x.title}>
              <Link
                to="/industries"
                className="group flex h-full min-h-[200px] flex-col justify-between bg-navy p-6 text-white transition duration-300 hover:bg-plum"
              >
                <div>
                  <h3 className="text-xl !text-white">{x.title}</h3>
                  <p className="mt-2 text-sm text-white/80">{x.desc}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold uppercase text-white/90 transition group-hover:gap-2">
                  Learn more <ArrowUpRight size={16} />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>

        <div className="mt-8 flex justify-center">
          <Link to="/industries" className="btn btn-primary uppercase">
            View all industries <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}