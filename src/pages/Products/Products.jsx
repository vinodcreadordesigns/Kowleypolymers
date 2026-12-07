import SEO from '../../seo/SEO'
import PageHeader from '../../components/common/PageHeader'
import ProductGrid from '../../components/products/ProductGrid'
import { PRODUCTS } from '../../data/products'
export default function Products() {
  return <><SEO title="Polyethylene & Thermoplastic Powders" path="/products" description="PE and LDPE powders for metal coating, fencing, rotational molding, carpet backing and more from Kowley Polymers, Pune." />
    <PageHeader title="Our products" text="High-quality thermoplastic powder solutions for diverse industrial applications." crumbs={[{ label:'Products' }]} />
    <section className="section"><div className="wrap"><ProductGrid items={PRODUCTS} /></div></section></>
}
