import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'
import ScrollToTop from '../components/common/ScrollToTop'
import Loader from '../components/common/Loader'
import PageTransition from '../components/animations/PageTransition'
export default function MainLayout() {
  const { pathname } = useLocation()
  return <><Loader /><Navbar /><AnimatePresence mode="wait"><PageTransition key={pathname}><Outlet /></PageTransition></AnimatePresence><Footer /><ScrollToTop /></>
}
