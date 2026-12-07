import { motion, useReducedMotion } from 'framer-motion'
const box = { hidden:{}, show:{ transition:{ staggerChildren:.13 } } }
const item = { hidden:{ opacity:0, y:50, scale:.96 }, show:{ opacity:1, y:0, scale:1, transition:{ duration:.75, ease:[.22,1,.36,1] } } }
export function Stagger({ children, className = '' }) {
  const rm = useReducedMotion()
  return <motion.div className={className} variants={box} initial={rm ? 'show' : 'hidden'} whileInView="show" viewport={{ once:true, margin:'-80px' }}>{children}</motion.div>
}
export function StaggerItem({ children, className = '' }) { return <motion.div className={className} variants={item}>{children}</motion.div> }
