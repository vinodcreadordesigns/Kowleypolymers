import { motion, useReducedMotion } from 'framer-motion'
const OFF = { up:{ y:48 }, down:{ y:-48 }, left:{ x:-70 }, right:{ x:70 }, zoom:{ scale:.88 }, fade:{} }
export default function AnimatedSection({ children, delay = 0, className = '', x = 0, variant = 'up' }) {
  const rm = useReducedMotion()
  const from = x ? { x } : OFF[variant]
  return <motion.div className={className} initial={rm ? false : { opacity:0, ...from }} whileInView={{ opacity:1, x:0, y:0, scale:1 }}
    viewport={{ once:true, margin:'-80px' }} transition={{ duration:.8, delay, ease:[.22,1,.36,1] }}>{children}</motion.div>
}
