import { motion } from 'framer-motion'
import AnimatedSection from '../animations/AnimatedSection'
export default function SectionHeading({ title, text, light, center }) {
  return <AnimatedSection className={`mb-12 max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
    <h2 className={`h-lg ${light ? '!text-white' : ''}`}>{title}</h2>
    <motion.span initial={{ scaleX:0 }} whileInView={{ scaleX:1 }} viewport={{ once:true }} transition={{ duration:.9, delay:.3 }} style={{ originX:center ? .5 : 0 }} className="mt-5 block h-1 w-20 bg-ember" />
    {text && <p className={`mt-4 text-lg ${light ? 'text-white/80' : 'text-ink/70'}`}>{text}</p>}
  </AnimatedSection>
}
