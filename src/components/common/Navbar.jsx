import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
  Phone,
  Mail,
  MapPin,
  AlignRight,
} from 'lucide-react'
import { NAV } from '../../data/navigation'
import { SITE } from '../../data/site'
import { useScrolled } from '../../hooks/useScrollAnimation'
import TopBar from './TopBar'

// TODO: apni real details yahan daalo
const PHONES = ['+91 98765 43210', '+91 98765 43211', '+91 20 1234 5678']
const EMAILS = [
  'info@kowleypolymers.com',
  'sales@kowleypolymers.com',
  'support@kowleypolymers.com',
  'accounts@kowleypolymers.com',
]
const ADDRESS =
  'Kowley Polymers Pvt. Ltd., Talegaon Dabhade, Pune, Maharashtra, India'
const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  ADDRESS
)}`

const listVar = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.25 } },
}
const itemVar = {
  hidden: { opacity: 0, x: 24 },
  show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' } },
}

export default function Navbar() {
  const scrolled = useScrolled()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [dd, setDd] = useState(false)
  const [info, setInfo] = useState(false)

  useEffect(() => {
    setOpen(false)
    setDd(false)
    setInfo(false)
  }, [pathname])

  // info panel: scroll lock + Esc to close
  useEffect(() => {
    if (!info) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && setInfo(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [info])

  const link = ({ isActive }) =>
    `py-2 text-sm font-bold uppercase tracking-wide transition ${
      isActive ? 'text-ember' : 'text-navy hover:text-ember'
    }`

  const items = NAV.filter((n) => n.label !== 'Contact Us')

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white shadow-lg shadow-navy/10">
      {/* 2 columns: left = logo (dono rows ki height), right = TopBar + nav */}
      <div className="grid grid-cols-[auto_1fr]">
        {/* Logo (white block) */}
        <Link
          to="/"
          aria-label="Kowley Polymers home"
          className={`row-span-2 flex items-center bg-white px-4 transition-all md:px-8 ${
            scrolled ? 'py-1' : 'py-2'
          }`}
        >
          <img
            src="/images/logo/logo.jpg"
            alt="Kowley Polymers – Thermoplastic Powders"
            width="160"
            height="150"
            className={`w-auto transition-all ${
              scrolled ? 'h-16 md:h-20' : 'h-20 md:h-32'
            }`}
          />
        </Link>

        {/* Top dark bar (hidden on scroll) */}
        <div>{!scrolled && <TopBar />}</div>

        {/* Main white row */}
        <div className="flex items-center justify-between gap-6 pl-2 pr-4 lg:pl-10 lg:pr-8">
          {/* Desktop nav */}
          <nav className="hidden items-center gap-9 lg:flex" aria-label="Main">
            {items.map((n) =>
              n.children ? (
                <div
                  key={n.label}
                  className="relative"
                  onMouseEnter={() => setDd(true)}
                  onMouseLeave={() => setDd(false)}
                >
                  <button
                    className={`flex items-center gap-1.5 py-2 text-sm font-bold uppercase tracking-wide transition ${
                      pathname.startsWith('/about')
                        ? 'text-ember'
                        : 'text-navy hover:text-ember'
                    }`}
                    aria-expanded={dd}
                    onClick={() => setDd(!dd)}
                  >
                    {n.label}
                    <ChevronDown
                      size={15}
                      className={`transition ${dd ? 'rotate-180' : ''}`}
                    />
                  </button>

                  <AnimatePresence>
                    {dd && (
                      <motion.ul
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute left-0 top-full w-60 overflow-hidden border-t-4 border-ember bg-white py-2 shadow-2xl"
                      >
                        {n.children.map((c) => (
                          <li key={c.to}>
                            <Link
                              to={c.to}
                              className="block px-5 py-3 text-sm font-bold text-navy transition hover:bg-mist hover:pl-7 hover:text-ember"
                            >
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <NavLink
                  key={n.to}
                  to={n.to}
                  end={n.to === '/'}
                  className={link}
                >
                  {n.label}
                </NavLink>
              )
            )}

            <NavLink to="/contact" className={link}>
              Contact
            </NavLink>
          </nav>

          {/* Right: call block + CTA + info icon (desktop) */}
          <div className="ml-auto hidden items-center gap-8 lg:flex">
            {SITE.phone && (
              <a
                href={`tel:${SITE.phone.replace(/\s+/g, '')}`}
                className="hidden items-center gap-3 xl:flex"
              >
                <span className="grid h-12 w-12 place-items-center rounded-full bg-ember text-white">
                  <Phone size={20} />
                </span>
                <span className="leading-tight">
                  <span className="block text-sm text-navy/60">
                    Call us anytime
                  </span>
                  <span className="block text-lg font-bold text-navy">
                    {SITE.phone}
                  </span>
                </span>
              </a>
            )}

            <div className="flex items-center gap-3">
              <Link
                to="/contact"
                className="btn btn-primary inline-flex items-center gap-2 !bg-navy py-3.5 font-bold hover:!bg-ember"
              >
                Get a quote <ArrowUpRight size={16} />
              </Link>

              {/* Info panel icon */}
              <button
                type="button"
                aria-label="Open company info"
                aria-expanded={info}
                onClick={() => setInfo(true)}
                className="group grid h-12 w-12 place-items-center bg-ember text-white transition hover:bg-navy"
              >
                <AlignRight
                  size={22}
                  className="transition-transform group-hover:scale-110"
                />
              </button>
            </div>
          </div>

          {/* Mobile toggle + info icon */}
          <div className="ml-auto flex items-center gap-2 lg:hidden">
            <button
              type="button"
              aria-label="Open company info"
              onClick={() => {
                setOpen(false)
                setInfo(true)
              }}
              className="grid h-11 w-11 place-items-center bg-navy text-white"
            >
              <AlignRight size={20} />
            </button>
            <button
              className="grid h-11 w-11 place-items-center bg-ember text-white"
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-navy/10 bg-navy lg:hidden"
          >
            <ul className="wrap py-4">
              {NAV.flatMap((n) =>
                n.children
                  ? [
                      { label: 'About', to: null },
                      ...n.children.map((c) => ({ ...c, sub: true })),
                    ]
                  : [n]
              ).map((n, i) =>
                n.to ? (
                  <li key={i}>
                    <NavLink
                      to={n.to}
                      end={n.to === '/'}
                      className={({ isActive }) =>
                        `block border-b border-white/10 py-3 font-bold uppercase ${
                          n.sub ? 'pl-5 text-sm' : ''
                        } ${isActive ? 'text-ember' : 'text-white'}`
                      }
                    >
                      {n.label}
                    </NavLink>
                  </li>
                ) : (
                  <li
                    key={i}
                    className="pt-3 text-xs font-bold uppercase text-white/50"
                  >
                    {n.label}
                  </li>
                )
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Info side panel */}
      <AnimatePresence>
        {info && (
          <>
            {/* Overlay */}
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setInfo(false)}
              className="fixed inset-0 z-[60] bg-navy/60 backdrop-blur-sm"
            />

            {/* Panel: mobile full, tablet 75%, desktop 50% */}
            <motion.aside
              key="panel"
              role="dialog"
              aria-modal="true"
              aria-label="Company information"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
              className="fixed right-0 top-0 z-[70] flex h-full w-full flex-col overflow-y-auto bg-white shadow-2xl md:w-3/4 lg:w-1/2"
            >
              {/* Header */}
              <div className="flex items-center justify-between gap-4 border-b border-navy/10 p-5 sm:p-8">
                <img
                  src="/images/logo/logo.jpg"
                  alt="Kowley Polymers"
                  className="h-12 w-auto sm:h-16"
                />
                <button
                  type="button"
                  aria-label="Close"
                  onClick={() => setInfo(false)}
                  className="grid h-11 w-11 shrink-0 place-items-center bg-navy text-white transition hover:bg-ember"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Body: horizontal 2-column grid */}
              <motion.div
                variants={listVar}
                initial="hidden"
                animate="show"
                className="grid flex-1 content-start gap-8 p-5 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-10 sm:p-8"
              >
                {/* About (full width) */}
                <motion.div variants={itemVar} className="sm:col-span-2">
                  <h3 className="text-xl font-extrabold uppercase text-navy sm:text-2xl">
                    Kowley Polymers Pvt. Ltd.
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink/70">
                    Manufacturer of polyethylene (PE) and LDPE powders for
                    coating and molding applications since 1990.
                  </p>
                  <span className="mt-5 block h-1 w-16 bg-logo-grad" />
                </motion.div>

                {/* Phones */}
                <motion.div variants={itemVar}>
                  <p className="mb-4 text-xs font-bold uppercase tracking-widest text-ember">
                    Call us
                  </p>
                  <ul className="space-y-3">
                    {PHONES.map((p) => (
                      <li key={p}>
                        <a
                          href={`tel:${p.replace(/\s+/g, '')}`}
                          className="group flex items-center gap-3"
                        >
                          <span className="grid h-10 w-10 shrink-0 place-items-center bg-mist text-ember transition group-hover:bg-ember group-hover:text-white">
                            <Phone size={18} />
                          </span>
                          <span className="font-semibold text-navy transition group-hover:text-ember">
                            {p}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                {/* Emails */}
                <motion.div variants={itemVar}>
                  <p className="mb-4 text-xs font-bold uppercase tracking-widest text-ember">
                    Email us
                  </p>
                  <ul className="space-y-3">
                    {EMAILS.map((m) => (
                      <li key={m}>
                        <a
                          href={`mailto:${m}`}
                          className="group flex items-center gap-3"
                        >
                          <span className="grid h-10 w-10 shrink-0 place-items-center bg-mist text-ember transition group-hover:bg-ember group-hover:text-white">
                            <Mail size={18} />
                          </span>
                          <span className="min-w-0 break-words text-sm font-semibold text-navy transition group-hover:text-ember sm:text-[15px]">
                            {m}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                {/* Address (full width) */}
                <motion.div
                  variants={itemVar}
                  className="border-t border-navy/10 pt-8 sm:col-span-2"
                >
                  <p className="mb-4 text-xs font-bold uppercase tracking-widest text-ember">
                    Visit us
                  </p>
                  <div className="flex items-start gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center bg-mist text-ember">
                      <MapPin size={18} />
                    </span>
                    <p className="text-sm font-medium leading-relaxed text-navy">
                      {ADDRESS}
                    </p>
                  </div>
                </motion.div>
              </motion.div>

              {/* Footer CTA: horizontal buttons */}
              <div className="flex flex-col gap-3 border-t border-navy/10 p-5 sm:flex-row sm:p-8">
                <a
                  href={MAP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary inline-flex flex-1 items-center justify-center gap-2 !bg-navy font-bold hover:!bg-ember"
                >
                  Get directions <ArrowUpRight size={16} />
                </a>
                <Link
                  to="/contact"
                  className="btn btn-primary inline-flex flex-1 items-center justify-center gap-2 font-bold"
                >
                  Get a quote <ArrowUpRight size={16} />
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}