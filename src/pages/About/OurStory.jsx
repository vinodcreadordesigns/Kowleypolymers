import SEO from '../../seo/SEO'
import PageHeader from '../../components/common/PageHeader'
import AnimatedSection from '../../components/animations/AnimatedSection'
const MILESTONES = [['1990','Kowley Polymers Pvt. Ltd. incorporated (26 December 1990).'],['Growth','Expanded into coating, molding and specialty powders. (Client to add dated milestones.)'],['Today','Supplying PE and LDPE powders from Talegaon Dabhade, Pune.']]
export default function OurStory() {
  return <><SEO title="Our Story" path="/about/our-story" description="The story of Kowley Polymers, a polymer powder manufacturer in Talegaon Dabhade, Pune, established in 1990." />
    <PageHeader title="Our story" text="Making polymer powders in Maharashtra since 1990." crumbs={[{ label:'About' }, { label:'Our Story' }]} />
    <section className="section"><div className="wrap grid gap-12 lg:grid-cols-2"><AnimatedSection><p className="text-lg leading-relaxed">Kowley Polymers Pvt. Ltd. was incorporated in 1990 and manufactures polyethylene and LDPE powders for coating and molding. Our facility is on the Old Mumbai–Pune Highway at Talegaon Dabhade.</p>
      <p className="mt-4 text-lg leading-relaxed">Our powders are used in metal coating, fencing, appliance components, rotational molding, carpet backing and more.</p></AnimatedSection>
      <div className="grid grid-cols-2 gap-4"><img src="/images/company/gate.webp" alt="Factory gate" width="600" height="400" loading="lazy" className="" /><img src="/images/manufacturing/mixing.webp" alt="Powder processing" width="600" height="400" loading="lazy" className="" /></div></div></section>
    <section className="section bg-mist"><div className="wrap max-w-3xl"><h2 className="h-lg mb-10">Milestones</h2>
      <ol className="space-y-8 border-l-2 border-ember pl-8">{MILESTONES.map(([y, t]) => <AnimatedSection key={y}><li className="relative"><span className="absolute -left-[41px] top-1 h-4 w-4  bg-ember" /><h3 className="text-2xl">{y}</h3><p className="mt-1">{t}</p></li></AnimatedSection>)}</ol></div></section></>
}
