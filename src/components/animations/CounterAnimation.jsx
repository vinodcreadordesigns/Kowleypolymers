import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'
export default function CounterAnimation({ to, suffix = '', duration = 2 }) {
  const ref = useRef(null), inView = useInView(ref, { once:true }), [v, setV] = useState(0)
  useEffect(() => { if (!inView) return; const c = animate(0, to, { duration, onUpdate: n => setV(Math.round(n)) }); return () => c.stop() }, [inView, to, duration])
  return <span ref={ref}>{v}{suffix}</span>
}
