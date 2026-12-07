import { Link } from 'react-router-dom'
import { SITE } from '../../data/site'
import AnimatedSection from '../animations/AnimatedSection'

const COLS = [
  {
    title: 'Quick links',
    links: [
      ['Home', '/'],
      ['About us', '/about/our-story'],
      ['Products', '/products'],
      ['Industries', '/industries'],
      ['Blog', '/blog'],
      ['Contact', '/contact'],
    ],
  },
  {
    title: 'Products',
    links: [
      ['PE powder', '/products/metal-coating-pe-powder'],
      ['LDPE powder', '/products/refrigerator-shelf-ldpe-powder'],
      ['Metal coating powder', '/products/metal-coating-pe-powder'],
      ['Rotational molding powder', '/products/rotational-molding-pe-powder'],
      ['Specialty powders', '/products'],
    ],
  },
]

const SOCIALS = [
  ['Facebook', 'facebook'],
  ['LinkedIn', 'linkedin'],
  ['Instagram', 'instagram'],
].filter(([, k]) => SITE.social?.[k])

const colTitle = 'mb-5 text-base font-semibold text-white'
const linkCls = 'text-sm text-white/60 transition hover:text-ember'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#041d3a] text-white">
      <style>{`
        @keyframes logoFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        .logo-float { animation: logoFloat 4s ease-in-out infinite; }
      `}</style>

      <div className="h-1.5 bg-logo-grad" />

      <AnimatedSection className="wrap relative grid gap-12 pb-10 pt-16 lg:grid-cols-12">
        {/* Brand */}
        <div className="lg:col-span-4">
          <Link to="/" className="group relative inline-block">
            {/* Gradient glow (animated) */}
            <span
              aria-hidden="true"
              className="absolute -inset-3 animate-pulse rounded-3xl bg-logo-grad opacity-50 blur-xl transition group-hover:opacity-80"
            />
            {/* Light panel so dark logo is clearly visible */}
            <span className="logo-float relative block rounded-2xl bg-white/95 px-5 py-4 shadow-2xl ring-1 ring-white/40 backdrop-blur transition duration-500 group-hover:scale-105">
              <img
                src="/images/logo/logo.jpg"
                alt="Kowley Polymers"
                width="240"
                height="220"
                loading="lazy"
                className="h-28 w-auto sm:h-36"
              />
            </span>
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
            Manufacturer of polyethylene and LDPE thermoplastic powders for
            coating and molding since 1990, from Talegaon Dabhade, Pune.
          </p>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8 lg:pl-8">
          {COLS.map((c) => (
            <div key={c.title}>
              <h3 className={colTitle}>{c.title}</h3>
              <ul className="space-y-3">
                {c.links.map(([label, to]) => (
                  <li key={label}>
                    <Link to={to} className={linkCls}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h3 className={colTitle}>Contact</h3>
            <ul className="space-y-3 text-sm text-white/60">
              <li>{SITE.address}</li>
              {SITE.phone && (
                <li>
                  <a href={`tel:${SITE.phone.replace(/\s+/g, '')}`} className={linkCls}>
                    {SITE.phone}
                  </a>
                </li>
              )}
              {SITE.email && (
                <li>
                  <a href={`mailto:${SITE.email}`} className={`${linkCls} break-all`}>
                    {SITE.email}
                  </a>
                </li>
              )}
              {SITE.mapEmbed && (
                <li>
                  <a
                    href={SITE.mapEmbed.replace('&output=embed', '')}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-ember hover:underline"
                  >
                    View on Google Maps
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className={colTitle}>Social</h3>
            <ul className="space-y-3">
              {SOCIALS.map(([label, k]) => (
                <li key={k}>
                  <a
                    href={SITE.social[k]}
                    target="_blank"
                    rel="noreferrer"
                    className={linkCls}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </AnimatedSection>

      {/* Copyright row */}
      <div className="wrap relative flex flex-wrap items-center justify-between gap-3 pb-6 text-sm text-white/60">
        <p>© {new Date().getFullYear()} Kowley Polymers Pvt. Ltd. All rights reserved.</p>
        <p>Privacy Policy · Terms &amp; Conditions</p>
      </div>

      {/* Big faded wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative -mb-[0.12em] select-none overflow-hidden text-center font-extrabold uppercase leading-[0.85] tracking-tight"
        style={{
          fontSize: 'clamp(4rem, 22vw, 17rem)',
          backgroundImage:
            'linear-gradient(to bottom, #ED791E 0%, rgba(237,121,30,0.55) 55%, rgba(237,121,30,0.1) 100%)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          color: 'transparent',
          WebkitTextFillColor: 'transparent',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, #000 22%, #000 78%, transparent 100%)',
          maskImage:
            'linear-gradient(to right, transparent 0%, #000 22%, #000 78%, transparent 100%)',
        }}
      >
        Kowley
      </div>
    </footer>
  )
}