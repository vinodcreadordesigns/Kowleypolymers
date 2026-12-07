import { Helmet } from 'react-helmet-async'
import { SITE } from '../data/site'
export default function SEO({ title, description, path = '/', image = '/images/logo/logo.png', jsonLd }) {
  const full = `${title} | ${SITE.name}`, url = SITE.url + path
  const org = { '@context':'https://schema.org', '@type':'Organization', name:SITE.name, url:SITE.url, logo:SITE.url+'/images/logo/logo.png',
    foundingDate:'1990-12-26', address:{ '@type':'PostalAddress', streetAddress:'745/1/1 Limb Phata, Old Mumbai – Pune Highway', addressLocality:'Talegaon Dabhade', addressRegion:'Maharashtra', postalCode:'410506', addressCountry:'IN' } }
  return (<Helmet><title>{full}</title><meta name="description" content={description} /><link rel="canonical" href={url} />
    <meta property="og:title" content={full} /><meta property="og:description" content={description} /><meta property="og:url" content={url} />
    <meta property="og:image" content={SITE.url + image} /><meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">{JSON.stringify(jsonLd || org)}</script></Helmet>)
}
