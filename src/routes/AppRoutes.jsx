import { Routes, Route } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import Home from '../pages/Home'
import OurStory from '../pages/About/OurStory'
import ManagementTeam from '../pages/About/ManagementTeam'
import MissionVision from '../pages/About/MissionVision'
import Products from '../pages/Products/Products'
import ProductDetailsPage from '../pages/Products/ProductDetailsPage'
import Industries from '../pages/Industries'
import Blog from '../pages/Blog/Blog'
import BlogDetails from '../pages/Blog/BlogDetails'
import Contact from '../pages/Contact'
import NotFound from '../pages/NotFound'
export default function AppRoutes() {
  return <Routes><Route element={<MainLayout />}>
    <Route path="/" element={<Home />} /><Route path="/about/our-story" element={<OurStory />} /><Route path="/about/management-team" element={<ManagementTeam />} />
    <Route path="/about/mission-vision" element={<MissionVision />} /><Route path="/products" element={<Products />} /><Route path="/products/:slug" element={<ProductDetailsPage />} />
    <Route path="/industries" element={<Industries />} /><Route path="/blog" element={<Blog />} /><Route path="/blog/:slug" element={<BlogDetails />} />
    <Route path="/contact" element={<Contact />} /><Route path="*" element={<NotFound />} /></Route></Routes>
}
