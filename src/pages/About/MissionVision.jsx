import SEO from '../../seo/SEO'
import AnimatedSection from '../../components/animations/AnimatedSection'
import PageHeader from '../../components/common/PageHeader'
// Statements below are placeholders – client must approve.
export default function MissionVision() {
  return <><SEO title="Mission & Vision" path="/about/mission-vision" description="The mission and vision of Kowley Polymers." />
    <PageHeader title="Mission & vision" crumbs={[{ label:'About' }, { label:'Mission & Vision' }]} />
    <section className="grid md:grid-cols-2"><AnimatedSection variant="left" className="bg-navy p-10 text-white md:p-20"><h2 className="h-lg !text-white">Our mission</h2><p className="mt-5 text-lg text-white/85">To manufacture quality thermoplastic powder solutions and meet the requirements of our industrial customers.</p></AnimatedSection>
      <AnimatedSection variant="right" className="bg-logo-grad p-10 text-white md:p-20"><h2 className="h-lg !text-white">Our vision</h2><p className="mt-5 text-lg text-white/90">To grow with innovation and excellence in the polymer manufacturing industry.</p></AnimatedSection></section>
    <section className="section"><div className="wrap grid gap-6 md:grid-cols-3">{[['Quality','Consistent powders for consistent results.'],['Integrity','Honest dealings with every customer.'],['Service','Responsive support for your application.']].map(([t, d]) =>
      <div key={t} className=" border border-black/5 p-8"><h3 className="text-2xl">{t}</h3><p className="mt-2">{d}</p></div>)}</div></section></>
}
