import ProductCard from './ProductCard'
export default function ProductGrid({ items }) {
  return <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{items.map((p, i) => <ProductCard key={p.slug} p={p} i={i} />)}</div>
}
