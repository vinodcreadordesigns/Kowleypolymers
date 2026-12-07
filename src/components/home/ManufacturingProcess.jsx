import { motion } from 'framer-motion'
import SectionHeading from '../common/SectionHeading'
// Confirm actual workflow with the client before publishing.
const STEPS = ['Understanding customer requirements', 'Material selection', 'Powder processing & manufacturing', 'Quality inspection', 'Packaging & dispatch']
export default function ManufacturingProcess() {
  return <section className="section"><div className="wrap"><SectionHeading title="How we work" />
    <ol className="relative grid gap-8 md:grid-cols-5">
      <motion.div initial={{ scaleX:0 }} whileInView={{ scaleX:1 }} viewport={{ once:true }} transition={{ duration:1.4 }} style={{ originX:0 }} className="absolute left-0 right-0 top-6 hidden h-0.5 bg-logo-grad md:block" />
      {STEPS.map((s, i) => <motion.li key={s} initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:i * .2 }} className="relative">
        <span className="relative z-10 grid h-12 w-12 place-items-center  bg-white text-lg font-extrabold text-navy ring-2 ring-ember">{i + 1}</span>
        <h3 className="mt-4 text-lg">{s}</h3></motion.li>)}</ol></div></section>
}
