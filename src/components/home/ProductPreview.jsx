import { PRODUCTS } from '../../data/products'
import SectionHeading from '../common/SectionHeading'
import ProductGrid from '../products/ProductGrid'
import Button from '../common/Button'
export default function ProductPreview() {
  return <section className="section bg-mist"><div className="wrap">
    <SectionHeading title="Our thermoplastic powder solutions" text="Explore our range of polyethylene and specialty thermoplastic powders developed for industrial coating and molding applications." />
    <ProductGrid items={PRODUCTS.slice(0, 6)} /><div className="mt-12 text-center"><Button to="/products">View all products</Button></div></div></section>
}
