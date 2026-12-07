import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
export default function ProductCard({ p, i = 0 }) {
  return <motion.article initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:(i % 3) * .08, duration:.6 }}
    className="group overflow-hidden  border border-black/5 bg-white shadow-sm transition hover:shadow-xl">
    <div className="aspect-[4/3] overflow-hidden bg-mist"><img src={p.image} alt={p.name} width="640" height="480" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" /></div>
    <div className="p-6"><h3 className="text-xl">{p.name}</h3><p className="mt-2 text-ink/70">{p.description}</p>
      <p className="mt-3 text-sm font-bold text-plum">Application: {p.application}</p>
      <Link to={`/products/${p.slug}`} className="btn btn-outline mt-5 !py-2">View details</Link></div>
  </motion.article>
}
