import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
export default function ScrollToTop() {
  const { pathname } = useLocation(), [show, setShow] = useState(false)
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  useEffect(() => { const f = () => setShow(window.scrollY > 600); window.addEventListener('scroll', f, { passive:true }); return () => window.removeEventListener('scroll', f) }, [])
  return show ? <button aria-label="Back to top" onClick={() => window.scrollTo({ top:0, behavior:'smooth' })}
    className="fixed bottom-5 right-5 z-40 grid h-12 w-12 place-items-center  bg-ember text-white shadow-lg hover:-translate-y-1 transition"><ArrowUp size={20} /></button> : null
}
