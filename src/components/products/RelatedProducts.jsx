import { PRODUCTS } from '../../data/products'
import ProductGrid from './ProductGrid'
export default function RelatedProducts({ slug }) {
  return <section className="section bg-mist"><div className="wrap"><h2 className="h-lg mb-10">Related products</h2>
    <ProductGrid items={PRODUCTS.filter(p => p.slug !== slug).slice(0, 3)} /></div></section>
}
