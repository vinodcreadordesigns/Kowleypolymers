import { Check } from 'lucide-react'
import Button from '../common/Button'
export default function ProductDetails({ p }) {
  return <section className="section"><div className="wrap grid gap-12 lg:grid-cols-2">
    <img src={p.image} alt={p.name} width="800" height="600" className="w-full  object-cover shadow-xl" />
    <div><h2 className="h-lg">Overview</h2><p className="mt-4 text-lg">{p.overview}</p>
      <h3 className="mt-8 text-2xl">Applications</h3><p className="mt-2 text-lg">{p.application}</p>
      <h3 className="mt-8 text-2xl">Key features</h3>
      {p.features.length ? <ul className="mt-3 space-y-2">{p.features.map(f => <li key={f} className="flex gap-2"><Check className="text-ember" />{f}</li>)}</ul>
        : <p className="mt-2 text-ink/70">Grade details and technical data are available on request.</p>}
      <div className="mt-8"><Button to={`/contact?product=${p.slug}`}>Send an inquiry</Button></div></div></div></section>
}
