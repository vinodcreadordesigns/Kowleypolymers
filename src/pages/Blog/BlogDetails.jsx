import { useParams } from 'react-router-dom'
import SEO from '../../seo/SEO'
import PageHeader from '../../components/common/PageHeader'
import BlogContent from '../../components/blog/BlogContent'
import RelatedBlogs from '../../components/blog/RelatedBlogs'
import Button from '../../components/common/Button'
import NotFound from '../NotFound'
import { BLOGS } from '../../data/blogs'
import { fmtDate } from '../../utils/helpers'
export default function BlogDetails() {
  const { slug } = useParams(), b = BLOGS.find(x => x.slug === slug)
  if (!b) return <NotFound />
  const ld = { '@context':'https://schema.org', '@type':'Article', headline:b.title, datePublished:b.date, publisher:{ '@type':'Organization', name:'Kowley Polymers Pvt. Ltd.' } }
  return <><SEO title={b.title} path={`/blog/${b.slug}`} description={b.excerpt} image={b.image} jsonLd={ld} />
    <PageHeader title={b.title} text={`${b.category} · ${fmtDate(b.date)}`} crumbs={[{ label:'Blog', to:'/blog' }, { label:b.title }]} />
    <BlogContent b={b} /><div className="wrap pb-16 text-center"><Button to="/products">Explore our powders</Button></div><RelatedBlogs slug={b.slug} /></>
}
