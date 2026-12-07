import SEO from '../../seo/SEO'
import PageHeader from '../../components/common/PageHeader'
import { MANAGEMENT } from '../../data/site'
import { Stagger, StaggerItem } from '../../components/animations/Stagger'
import { User } from 'lucide-react'
export default function ManagementTeam() {
  return <><SEO title="Management Team" path="/about/management-team" description="Meet the leadership team of Kowley Polymers Pvt. Ltd." />
    <PageHeader title="Meet our leadership team" crumbs={[{ label:'About' }, { label:'Management Team' }]} />
    <section className="section"><Stagger className="wrap grid gap-8 sm:grid-cols-2">{MANAGEMENT.map(m => <StaggerItem key={m.name}><div className="group  bg-mist p-8 transition hover:-translate-y-2 hover:shadow-xl">
      {m.photo ? <img src={m.photo} alt={m.name} width="400" height="400" className="mb-6 h-48 w-48  object-cover" /> : <div className="mb-6 grid h-48 w-48 place-items-center  bg-logo-grad text-white"><User size={64} /></div>}
      <h2 className="text-2xl">{m.name}</h2><p className="mt-1 font-bold text-ember">{m.role}</p><p className="mt-3 text-ink/70">{m.bio}</p></div></StaggerItem>)}</Stagger></section></>
}
