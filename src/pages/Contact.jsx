import { useState } from 'react'
import { motion } from 'framer-motion'
import { useSearchParams } from 'react-router-dom'
import SEO from '../seo/SEO'
import PageHeader from '../components/common/PageHeader'
import { SITE, MANAGEMENT } from '../data/site'
import { PRODUCTS } from '../data/products'
import { isEmail, isPhone } from '../utils/helpers'
const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT
const F = 'w-full  border border-black/15 px-4 py-3 focus:border-ember focus:outline-none'
const E = ({ m }) => m ? <p role="alert" className="mt-1 text-sm text-red-600">{m}</p> : null
export default function Contact() {
  const [sp] = useSearchParams()
  const [v, setV] = useState({ name:'', company:'', email:'', phone:'', product:sp.get('product') || '', subject:'', message:'' })
  const [err, setErr] = useState({}), [state, setState] = useState('idle')
  const set = k => e => setV({ ...v, [k]: e.target.value })
  async function submit(e) {
    e.preventDefault()
    const x = {}
    if (!v.name.trim()) x.name = 'Enter your full name.'
    if (!isEmail(v.email)) x.email = 'Enter a valid email address.'
    if (v.phone && !isPhone(v.phone)) x.phone = 'Enter a valid phone number.'
    if (!v.subject.trim()) x.subject = 'Enter a subject.'
    if (v.message.trim().length < 10) x.message = 'Message must be at least 10 characters.'
    setErr(x); if (Object.keys(x).length) return
    if (!ENDPOINT) { setState('unconfigured'); return }
    setState('sending')
    try { const r = await fetch(ENDPOINT, { method:'POST', headers:{ 'Content-Type':'application/json', Accept:'application/json' }, body:JSON.stringify(v) }); if (!r.ok) throw 0; setState('ok') } catch { setState('error') }
  }
  return <><SEO title="Contact Us" path="/contact" description="Contact Kowley Polymers in Talegaon Dabhade, Pune for thermoplastic powder inquiries." />
    <PageHeader title="Let's discuss your polymer powder requirements" text="Get in touch with our team for product information, industrial applications, and business inquiries." crumbs={[{ label:'Contact' }]} />
    <section className="section"><div className="wrap grid gap-12 lg:grid-cols-5">
      <div className="lg:col-span-2"><h2 className="text-2xl">{SITE.name}</h2><p className="mt-3">{SITE.address}</p>
        <p className="mt-3"><b>{MANAGEMENT[0].name}</b> – {MANAGEMENT[0].role}</p>
        {SITE.phone && <p className="mt-3">Phone: {SITE.phone}</p>}{SITE.email && <p>Email: {SITE.email}</p>}
        <iframe title="Kowley Polymers location" src={SITE.mapEmbed} loading="lazy" className="mt-6 h-72 w-full  border-0" /></div>
      <motion.form initial={{ opacity:0, x:70 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }} transition={{ duration:.8 }} onSubmit={submit} noValidate className="grid gap-4  bg-mist p-6 sm:grid-cols-2 md:p-8 lg:col-span-3">
        <label>Full name *<input className={F} value={v.name} onChange={set('name')} /><E m={err.name} /></label>
        <label>Company name<input className={F} value={v.company} onChange={set('company')} /></label>
        <label>Email address *<input type="email" className={F} value={v.email} onChange={set('email')} /><E m={err.email} /></label>
        <label>Phone number<input type="tel" className={F} value={v.phone} onChange={set('phone')} /><E m={err.phone} /></label>
        <label className="sm:col-span-2">Product interested in<select className={F} value={v.product} onChange={set('product')}><option value="">Select a product</option>{PRODUCTS.map(p => <option key={p.slug} value={p.slug}>{p.name}</option>)}</select></label>
        <label className="sm:col-span-2">Subject *<input className={F} value={v.subject} onChange={set('subject')} /><E m={err.subject} /></label>
        <label className="sm:col-span-2">Message *<textarea rows="5" className={F} value={v.message} onChange={set('message')} /><E m={err.message} /></label>
        <div className="sm:col-span-2"><button className="btn btn-primary" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send inquiry'}</button>
          <div aria-live="polite" className="mt-3 text-sm">
            {state === 'ok' && <p className="font-bold text-green-700">Thank you. Your inquiry has been sent.</p>}
            {state === 'error' && <p className="font-bold text-red-600">Your inquiry could not be sent. Please try again.</p>}
            {state === 'unconfigured' && <p className="font-bold text-red-600">The form is not connected yet. Set VITE_FORM_ENDPOINT to enable sending.</p>}</div></div>
      </motion.form></div></section></>
}
