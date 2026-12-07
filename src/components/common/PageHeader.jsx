import { motion } from 'framer-motion'
import Breadcrumb from './Breadcrumb'
import LogoParticles from '../animations/LogoParticles'
export default function PageHeader({ title, text, crumbs = [] }) {
  return <header className="relative overflow-hidden bg-navy pt-44 pb-16 md:pt-56 md:pb-24">
    <motion.div initial={{ opacity:0 }} animate={{ opacity:.4 }} transition={{ duration:1.2 }} className="absolute inset-0 bg-logo-grad" />
    <LogoParticles className="absolute -right-10 -top-6 hidden h-[120%] w-auto opacity-30 md:block" />
    <div className="wrap relative">
      <motion.div initial={{ opacity:0, x:-30 }} animate={{ opacity:1, x:0 }} transition={{ duration:.6 }}><Breadcrumb items={crumbs} /></motion.div>
      <motion.span initial={{ scaleX:0 }} animate={{ scaleX:1 }} transition={{ duration:.8, delay:.2 }} style={{ originX:0 }} className="mt-6 block h-1.5 w-16 bg-ember" />
      <h1 className="h-xl mt-4 max-w-4xl overflow-hidden !text-white"><motion.span className="block" initial={{ y:'100%' }} animate={{ y:0 }} transition={{ duration:.9, delay:.3, ease:[.22,1,.36,1] }}>{title}</motion.span></h1>
      {text && <motion.p initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:.7, duration:.7 }} className="mt-5 max-w-2xl text-lg text-white/80">{text}</motion.p>}</div>
  </header>
}
