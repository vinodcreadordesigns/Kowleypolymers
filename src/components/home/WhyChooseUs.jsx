import { Factory, Layers, Boxes, ShieldCheck, Handshake, Target } from 'lucide-react'
import SectionHeading from '../common/SectionHeading'
import AnimatedSection from '../animations/AnimatedSection'
const W = [[Factory,'Established manufacturing experience','Producing polymer powders since 1990.'],[Layers,'Specialised powder solutions','Thermoplastic powders focused on coating and molding.'],[Boxes,'Multiple industrial applications','One supplier for many end uses.'],[ShieldCheck,'Product quality focus','Quality is part of every batch conversation.'],[Handshake,'Customer-oriented approach','We work with your requirements.'],[Target,'Industry-specific solutions','Powders matched to your application.']]
export default function WhyChooseUs() {
  return <section className="section bg-navy"><div className="wrap"><SectionHeading light title="Why choose Kowley Polymers?" />
    <div className="grid gap-px overflow-hidden  bg-white/10 sm:grid-cols-2 lg:grid-cols-3">{W.map(([I, t, d], i) => <AnimatedSection key={t} delay={i * .06} className="bg-navy p-8 transition hover:bg-royal">
      <I className="text-ember" size={32} /><h3 className="mt-4 text-xl !text-white">{t}</h3><p className="mt-2 text-white/70">{d}</p></AnimatedSection>)}</div></div></section>
}
