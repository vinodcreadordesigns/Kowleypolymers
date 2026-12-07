import { motion } from 'framer-motion'
import AnimatedSection from '../animations/AnimatedSection'
import ImageReveal from '../animations/ImageReveal'
import Eyebrow from '../common/Eyebrow'
// PLACEHOLDER values – replace with client-approved figures or remove the bars.
const BARS = [['Quality focus', 100], ['Coating powders', 90], ['Molding powders', 85]]
export default function FeatureBars() {
  return <section className="section"><div className="wrap grid items-center gap-14 lg:grid-cols-2">
    <AnimatedSection variant="left" className="order-2 lg:order-1"><Eyebrow>Kowley company features</Eyebrow>
      <h2 className="h-lg">We make finest polymer powders with great passion</h2>
      <p className="mt-6 text-lg text-ink/70">From coating powders for metal parts to rotational molding grades, our range covers the needs of many industries. We focus on consistent quality in every batch.</p>
      <div className="mt-10 space-y-7">{BARS.map(([l, v], i) => <div key={l}><div className="mb-2 flex justify-between font-bold text-navy"><span>{l}</span><span>{v}%</span></div>
        <div className="h-2 overflow-hidden bg-navy/10"><motion.div initial={{ width:0 }} whileInView={{ width:v + '%' }} viewport={{ once:true }} transition={{ duration:1.6, delay:.3 + i * .25, ease:'easeOut' }} className="h-full bg-ember" /></div></div>)}</div></AnimatedSection>
    <div className="order-1 grid grid-cols-5 grid-rows-2 gap-3 lg:order-2">
      <ImageReveal className="col-span-3 row-span-2"><img src="/images/products/mesh-samples.webp" alt="Coated mesh samples" width="600" height="800" loading="lazy" className="h-full w-full object-cover" /></ImageReveal>
      <ImageReveal delay={.3} className="col-span-2"><img src="/images/products/dish-rack.webp" alt="Coated dish rack" width="400" height="400" loading="lazy" className="h-full w-full object-cover" /></ImageReveal>
      <ImageReveal delay={.6} className="col-span-2"><img src="/images/manufacturing/mixing.webp" alt="Powder processing" width="400" height="400" loading="lazy" className="h-full w-full object-cover" /></ImageReveal></div>
  </div></section>
}
