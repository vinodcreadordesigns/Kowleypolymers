import { BLOGS } from '../../data/blogs'
import SectionHeading from '../common/SectionHeading'
import BlogGrid from '../blog/BlogGrid'
import Button from '../common/Button'
export default function LatestBlogs() {
  return <section className="section"><div className="wrap"><SectionHeading title="Latest articles" />
    <BlogGrid items={BLOGS.slice(0, 3)} /><div className="mt-12 text-center"><Button to="/blog" variant="outline">View all articles</Button></div></div></section>
}
