import { Link } from 'react-router-dom'
import { fmtDate } from '../../utils/helpers'
export default function BlogCard({ b }) {
  return <article className="group overflow-hidden  border border-black/5 bg-white shadow-sm transition hover:shadow-xl">
    <div className="aspect-[16/10] overflow-hidden"><img src={b.image} alt={b.title} width="640" height="400" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" /></div>
    <div className="p-6"><p className="text-sm text-plum"><b>{b.category}</b> · <time dateTime={b.date}>{fmtDate(b.date)}</time></p>
      <h3 className="mt-2 text-xl">{b.title}</h3><p className="mt-2 text-ink/70">{b.excerpt}</p>
      <Link to={`/blog/${b.slug}`} className="mt-4 inline-block font-bold text-ember hover:underline">Read more</Link></div></article>
}
