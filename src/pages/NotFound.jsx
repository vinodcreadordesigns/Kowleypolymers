import SEO from '../seo/SEO'
import Button from '../components/common/Button'
export default function NotFound() {
  return <section className="grid min-h-screen place-items-center bg-mist px-5 text-center"><SEO title="Page not found" description="Page not found." />
    <div><h1 className="h-xl">Page not found</h1><p className="mt-4">This page does not exist or has moved.</p><div className="mt-6"><Button to="/">Back to home</Button></div></div></section>
}
