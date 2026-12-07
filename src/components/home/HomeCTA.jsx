import AnimatedSection from '../animations/AnimatedSection'
import Button from '../common/Button'

export default function HomeCTA() {
  return (
    <section className="bg-orange-500 py-12 text-white">
      <AnimatedSection
        variant="zoom"
        className="wrap flex flex-col items-center justify-between gap-6 md:flex-row"
      >
        <p className="text-xl font-medium">Get in touch with us to learn more.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button to="/contact">Get in touch</Button>
          <Button to="/products" variant="ghost">Explore products</Button>
        </div>
      </AnimatedSection>
    </section>
  )
}