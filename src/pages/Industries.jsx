import { Link } from 'react-router-dom'
import SEO from '../seo/SEO'
import PageHeader from '../components/common/PageHeader'
import AnimatedSection from '../components/animations/AnimatedSection'
import { INDUSTRIES } from '../data/industries'
import { PRODUCTS } from '../data/products'
import Button from '../components/common/Button'
export default function Industries() {
  return <><SEO title="Industries We Serve" path="/industries" description="Industries using Kowley Polymers powders: metal coating, fencing, appliances, rotational molding, carpet and more." />
    <PageHeader title="Industries we serve" text="Where our polymer powders are used." crumbs={[{ label:'Industries' }]} />
    {INDUSTRIES.map((x, i) => <section key={x.title} className={i % 2 ? 'bg-mist' : ''}><div className="wrap grid items-center gap-10 py-14 md:grid-cols-2">
      <AnimatedSection x={i % 2 ? 40 : -40} className={i % 2 ? 'md:order-2' : ''}><img src={x.image} alt={x.title} width="800" height="600" loading="lazy" className="aspect-[4/3] w-full  object-cover shadow-xl" /></AnimatedSection>
      <AnimatedSection><h2 className="h-lg">{x.title}</h2><p className="mt-4 text-lg">{x.desc}</p>
        <p className="mt-4 font-bold text-plum">Related products</p><ul className="mt-1 space-y-1">{x.products.map(s => <li key={s}><Link className="text-royal underline" to={`/products/${s}`}>{PRODUCTS.find(p => p.slug === s)?.name}</Link></li>)}</ul>
        <div className="mt-6"><Button to="/contact">Inquire now</Button></div></AnimatedSection></div></section>)}</>
}
