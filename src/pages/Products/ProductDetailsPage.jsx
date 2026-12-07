import { useParams } from 'react-router-dom'
import SEO from '../../seo/SEO'
import PageHeader from '../../components/common/PageHeader'
import ProductDetails from '../../components/products/ProductDetails'
import RelatedProducts from '../../components/products/RelatedProducts'
import NotFound from '../NotFound'
import { PRODUCTS } from '../../data/products'
export default function ProductDetailsPage() {
  const { slug } = useParams(), p = PRODUCTS.find(x => x.slug === slug)
  if (!p) return <NotFound />
  return <><SEO title={p.name} path={`/products/${p.slug}`} description={p.description} image={p.image} />
    <PageHeader title={p.name} text={p.description} crumbs={[{ label:'Products', to:'/products' }, { label:p.name }]} />
    <ProductDetails p={p} /><RelatedProducts slug={p.slug} /></>
}
