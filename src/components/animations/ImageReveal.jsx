import { motion, useReducedMotion } from 'framer-motion'
// Image wipes in from the left while the photo settles from a slight zoom.
export default function ImageReveal({ children, className = '', delay = 0 }) {
  const rm = useReducedMotion()
  return <motion.div className={`overflow-hidden ${className}`} initial={rm ? false : { clipPath:'inset(0 100% 0 0)' }} whileInView={{ clipPath:'inset(0 0% 0 0)' }}
    viewport={{ once:true, margin:'-60px' }} transition={{ duration:1.1, delay, ease:[.77,0,.18,1] }}>
    <motion.div className="h-full w-full" initial={rm ? false : { scale:1.25 }} whileInView={{ scale:1 }} viewport={{ once:true }} transition={{ duration:1.5, delay, ease:'easeOut' }}>{children}</motion.div></motion.div>
}
