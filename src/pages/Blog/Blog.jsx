import SEO from '../../seo/SEO'
import PageHeader from '../../components/common/PageHeader'
import BlogGrid from '../../components/blog/BlogGrid'
import { BLOGS } from '../../data/blogs'
export default function Blog() {
  return <><SEO title="Blog" path="/blog" description="Articles on thermoplastic powder coating, molding and polymer powder selection." />
    <PageHeader title="Articles & insights" crumbs={[{ label:'Blog' }]} /><section className="section"><div className="wrap"><BlogGrid items={BLOGS} /></div></section></>
}
