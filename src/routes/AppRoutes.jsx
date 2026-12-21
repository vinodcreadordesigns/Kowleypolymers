import { lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import Home from '../pages/Home'

const OurStory = lazy(() => import('../pages/About/OurStory'))
const ManagementTeam = lazy(() => import('../pages/About/ManagementTeam'))
const MissionVision = lazy(() => import('../pages/About/MissionVision'))
const Products = lazy(() => import('../pages/Products/Products'))
const ProductDetailsPage = lazy(() => import('../pages/Products/ProductDetailsPage'))
const Industries = lazy(() => import('../pages/Industries'))
const Blog = lazy(() => import('../pages/Blog/Blog'))
const BlogDetails = lazy(() => import('../pages/Blog/BlogDetails'))
const Contact = lazy(() => import('../pages/Contact'))
const NotFound = lazy(() => import('../pages/NotFound'))

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about/our-story" element={<OurStory />} />
        <Route path="/about/management-team" element={<ManagementTeam />} />
        <Route path="/about/mission-vision" element={<MissionVision />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:slug" element={<ProductDetailsPage />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogDetails />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}