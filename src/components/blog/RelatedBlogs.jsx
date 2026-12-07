import { BLOGS } from '../../data/blogs'
import BlogGrid from './BlogGrid'
export default function RelatedBlogs({ slug }) {
  return <section className="section bg-mist"><div className="wrap"><h2 className="h-lg mb-10">Related articles</h2><BlogGrid items={BLOGS.filter(b => b.slug !== slug).slice(0, 3)} /></div></section>
}
