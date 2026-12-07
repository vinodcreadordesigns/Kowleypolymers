import { useEffect, useState } from 'react'
export function useScrolled(offset = 40) {
  const [s, set] = useState(false)
  useEffect(() => { const f = () => set(window.scrollY > offset); f(); window.addEventListener('scroll', f, { passive:true }); return () => window.removeEventListener('scroll', f) }, [offset])
  return s
}
