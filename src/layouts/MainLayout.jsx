import { Suspense } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'
import ScrollToTop from '../components/common/ScrollToTop'
import Loader from '../components/common/Loader'
import PageTransition from '../components/animations/PageTransition'

export default function MainLayout() {
  const { pathname } = useLocation()

  return (
    <>
      <Loader />
      <Navbar />
      {/* overflow-x-clip: nothing can make the page wider than the screen */}
      <div className="w-full overflow-x-clip">
        <AnimatePresence mode="wait">
          <PageTransition key={pathname}>
            <Suspense fallback={<div className="min-h-screen" />}>
              <Outlet />
            </Suspense>
          </PageTransition>
        </AnimatePresence>
        <Footer />
      </div>
      <ScrollToTop />
    </>
  )
}