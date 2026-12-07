import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
export default function Breadcrumb({ items }) {
  return <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-white/70">
    <Link to="/" className="hover:text-white">Home</Link>
    {items.map((it, i) => <span key={i} className="flex items-center gap-1"><ChevronRight size={14} />{it.to ? <Link to={it.to} className="hover:text-white">{it.label}</Link> : <span className="text-white">{it.label}</span>}</span>)}
  </nav>
}
