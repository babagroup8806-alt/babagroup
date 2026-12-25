/* ------------------------------------------------------------------
   App shell: React Router with lazy-loaded routes, theme initialisation
   and the floating WhatsApp button on every page.
------------------------------------------------------------------ */

import { Suspense, useEffect, lazy } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { FloatingWhatsApp } from './components/layout/FloatingWhatsApp'
import { WelcomeNotice } from './components/ui/WelcomeNotice'

const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Services = lazy(() => import('./pages/Services'))
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'))
const Projects = lazy(() => import('./pages/Projects'))
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'))
const Contact = lazy(() => import('./pages/Contact'))
const Privacy = lazy(() => import('./pages/Privacy'))
const NotFound = lazy(() => import('./pages/NotFound'))

function App() {
  // Apply saved theme on mount so the Tailwind dark class is active
  // as early as possible (a matching script in index.html runs sooner).
  useEffect(() => {
    try {
      const stored = localStorage.getItem('baba-theme')
      const prefersDark =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-color-scheme: dark)').matches
      const root = document.documentElement
      if (stored === 'dark' || (!stored && prefersDark)) {
        root.classList.add('dark')
        root.style.colorScheme = 'dark'
      } else {
        root.classList.remove('dark')
        root.style.colorScheme = 'light'
      }
    } catch {
      // localStorage may be unavailable in private mode
    }
  }, [])

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Suspense fallback={null}>
        <WelcomeNotice />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:id" element={<ServiceDetail />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
        <FloatingWhatsApp context="global" />
      </Suspense>
    </BrowserRouter>
  )
}

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return null
}

export default App
