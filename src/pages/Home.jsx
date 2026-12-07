import SEO from '../seo/SEO'
import HeroSection from '../components/home/HeroSection'
import AboutPreview from '../components/home/AboutPreview'
import Statistics from '../components/home/Statistics'
import ProductPreview from '../components/home/ProductPreview'
import IndustriesPreview from '../components/home/IndustriesPreview'
import WhyChooseUs from '../components/home/WhyChooseUs'
import ManufacturingProcess from '../components/home/ManufacturingProcess'
import ManagementPreview from '../components/home/ManagementPreview'
import Testimonials from '../components/home/Testimonials'
import LatestBlogs from '../components/home/LatestBlogs'
import FeatureBars from '../components/home/FeatureBars'
import HomeCTA from '../components/home/HomeCTA'
export default function Home() {
  return <><SEO title="Thermoplastic Powder Manufacturer in Pune" description="Kowley Polymers manufactures PE and LDPE thermoplastic powders for coating and molding in Talegaon Dabhade, Pune. Established 1990." />
    <HeroSection /><AboutPreview /><Statistics /><FeatureBars /><ProductPreview /><IndustriesPreview /><WhyChooseUs /><ManufacturingProcess /><Testimonials /><ManagementPreview /><LatestBlogs /><HomeCTA /></>
}
