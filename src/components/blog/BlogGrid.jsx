import BlogCard from './BlogCard'
import { Stagger, StaggerItem } from '../animations/Stagger'
export default function BlogGrid({ items }) { return <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{items.map(b => <StaggerItem key={b.slug}><BlogCard b={b} /></StaggerItem>)}</Stagger> }
