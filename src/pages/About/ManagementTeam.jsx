import { useState } from 'react'
import { User } from 'lucide-react'
import SEO from '../../seo/SEO'
import { Stagger, StaggerItem } from '../../components/animations/Stagger'

// Photos are in public/images/team/
// Replace each file with the real photo, keeping the same file name
const LEADERS = [
  {
    name: 'Name Here',
    role: 'Managing Director',
    photo: '/images/team/managing-director.jpg',
    about:
      'Leads the overall direction of Kowley Polymers, with a focus on consistent product quality, long-term customer relationships and steady business growth.',
  },
  {
    name: 'Name Here',
    role: 'Director',
    photo: '/images/team/director.jpg',
    about:
      'Oversees day-to-day operations and works closely with the team to ensure reliable production, timely delivery and dependable customer service.',
  },
]

const TEAM = [
  { name: 'Member 1', role: 'Designation', photo: '/images/team/member-1.jpg' },
  { name: 'Member 2', role: 'Designation', photo: '/images/team/member-2.jpg' },
  { name: 'Member 3', role: 'Designation', photo: '/images/team/member-3.jpg' },
  { name: 'Member 4', role: 'Designation', photo: '/images/team/member-4.jpg' },
  { name: 'Member 5', role: 'Designation', photo: '/images/team/member-5.jpg' },
  { name: 'Member 6', role: 'Designation', photo: '/images/team/member-6.jpg' },
  { name: 'Member 7', role: 'Designation', photo: '/images/team/member-7.jpg' },
  { name: 'Member 8', role: 'Designation', photo: '/images/team/member-8.jpg' },
]

function Card({ name, role, photo, about, large }) {
  const [failed, setFailed] = useState(false) // show icon if image is missing

  return (
    <article className="group h-full overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="aspect-[4/5] overflow-hidden bg-mist">
        {photo && !failed ? (
          <img
            src={photo}
            alt={`${name}, ${role}`}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="grid h-full w-full place-items-center text-navy/25">
            <User className="h-1/3 w-1/3" aria-hidden="true" />
          </div>
        )}
      </div>
      <div className={`text-center ${large ? 'p-5 sm:p-6' : 'p-3 sm:p-4'}`}>
        <h3 className={`font-bold text-navy ${large ? 'text-xl sm:text-2xl' : 'text-sm sm:text-lg'}`}>
          {name}
        </h3>
        <p className={`mt-1 font-semibold text-ember ${large ? 'text-sm sm:text-base' : 'text-xs sm:text-sm'}`}>
          {role}
        </p>
        {about && (
          <p className="mt-3 text-sm leading-relaxed text-ink/70 sm:text-base">
            {about}
          </p>
        )}
      </div>
    </article>
  )
}

export default function ManagementTeam() {
  return (
    <>
      <SEO
        title="Management Team"
        path="/about/management-team"
        description="Meet the leadership team of Kowley Polymers Pvt. Ltd."
      />

      {/* Top padding keeps the content below the fixed navbar */}
      <section className="pb-16 pt-28 sm:pt-32 md:pb-24 md:pt-40 xl:pt-44 2xl:pt-48">
        <div className="wrap px-4 sm:px-6">
          <h1 className="text-center text-2xl font-extrabold text-navy sm:text-3xl lg:text-4xl">
            Our leadership team
          </h1>
          <span className="mx-auto mt-4 block h-1 w-16 bg-logo-grad" />

          {/* Managing Director and Director */}
          <Stagger className="mx-auto mt-10 grid max-w-sm gap-6 sm:max-w-2xl sm:grid-cols-2 lg:gap-10">
            {LEADERS.map((m) => (
              <StaggerItem key={m.role}>
                <Card {...m} large />
              </StaggerItem>
            ))}
          </Stagger>

          {/* 8 team members */}
          <h2 className="mt-14 text-center text-xl font-bold text-navy sm:mt-20 sm:text-3xl">
            Our team
          </h2>
          <Stagger className="mt-8 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
            {TEAM.map((m, i) => (
              <StaggerItem key={i}>
                <Card {...m} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  )
}