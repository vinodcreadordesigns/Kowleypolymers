import { Mail, Phone, Clock } from 'lucide-react'
import { SITE } from '../../data/site'

// Apne real social media links yahan daalein
const SOCIALS = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/YOUR_PAGE',
    path: 'M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Zm5.2-2.45a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/YOUR_PAGE',
    path: 'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11.5H3V9.75Zm6.5 0h3.83v1.57h.05c.53-1 1.84-2.07 3.78-2.07 4.04 0 4.79 2.66 4.79 6.1v5.9h-4v-5.23c0-1.25-.02-2.85-1.74-2.85-1.74 0-2.01 1.36-2.01 2.76v5.32h-4V9.75Z',
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/YOUR_PAGE',
    path: 'M13.5 22v-8.2h2.8l.45-3.3H13.5V8.4c0-.95.27-1.6 1.62-1.6h1.73V3.85A22.7 22.7 0 0 0 14.33 3.7c-2.5 0-4.2 1.5-4.2 4.3v2.5H7.3v3.3h2.83V22h3.37Z',
  },
]

// Working hours yahan change karein
const HOURS = 'Mon - Sat 8:00 - 17:30, Sunday - CLOSED'

/*
  Ye bar Navbar ke right column me aata hai.
  Left side ka slanted (tirchha) cut image jaisa hai:
  upar se wide, neeche se thoda andar.
*/
export default function TopBar() {
  return (
    <div
      className="hidden h-11 bg-navy pl-16 text-sm font-medium text-white md:flex md:items-stretch md:justify-between"
      style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 44px 100%)' }}
    >
      {/* Left: phone + hours */}
      <div className="flex items-center">
        {SITE.phone && (
          <a
            href={`tel:${SITE.phone.replace(/\s+/g, '')}`}
            className="flex h-full items-center gap-2 border-r border-white/10 pr-6 transition hover:text-ember"
          >
            <Phone size={15} className="text-ember" />
            {SITE.phone}
          </a>
        )}

        <span className="flex h-full items-center gap-2 pl-6">
          <Clock size={15} className="text-ember" />
          {HOURS}
        </span>
      </div>

      {/* Right: email + social boxes */}
      <div className="flex items-stretch">
        {SITE.email && (
          <a
            href={`mailto:${SITE.email}`}
            className="mr-4 flex items-center gap-2 transition hover:text-ember"
          >
            <Mail size={16} className="text-ember" />
            {SITE.email}
          </a>
        )}

        {SOCIALS.map((s) => (
          <a
            key={s.name}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.name}
            className="grid w-12 place-items-center border-l border-white/10 text-white transition hover:bg-ember"
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d={s.path} />
            </svg>
          </a>
        ))}
      </div>
    </div>
  )
}