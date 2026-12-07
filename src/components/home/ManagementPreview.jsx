import { MANAGEMENT } from '../../data/site'
import { Stagger, StaggerItem } from '../animations/Stagger'
import SectionHeading from '../common/SectionHeading'
import Button from '../common/Button'
export default function ManagementPreview() {
  return <section className="section bg-mist"><div className="wrap"><SectionHeading title="Leadership" text="The people guiding Kowley Polymers." />
    <Stagger className="grid gap-6 sm:grid-cols-2">{MANAGEMENT.map(m => <StaggerItem key={m.name}><div className=" border-l-4 border-ember bg-white p-8 shadow-sm"><h3 className="text-2xl">{m.name}</h3><p className="mt-1 font-bold text-plum">{m.role}</p></div></StaggerItem>)}</Stagger>
    <div className="mt-10"><Button to="/about/management-team" variant="outline">View management team</Button></div></div></section>
}
