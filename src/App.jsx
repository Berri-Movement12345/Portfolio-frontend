import { useEffect, lazy, Suspense } from 'react'
import { Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Lenis from 'lenis'
import { useDispatch, useSelector } from 'react-redux'
import { getMe } from '@/store/slices/authSlice'

// Layout
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import CustomCursor from '@/components/common/CustomCursor'
import ScrollProgress from '@/components/common/ScrollProgress'
import WhatsAppChatButton from '@/components/common/WhatsAppChatButton'
import Loader from '@/components/common/Loader'

// Pages - Public routes (bundled)
import Home from '@/pages/Home'
import About from '@/pages/About'
import Projects from '@/pages/Projects'
import ProjectDetail from '@/pages/ProjectDetail'
import Skills from '@/pages/Skills'
import Services from '@/pages/Services'
import Experience from '@/pages/Experience'
import Contact from '@/pages/Contact'
import NotFound from '@/pages/NotFound'
import Resume from '@/pages/Resume'

// Pages - Auth pages (bundled)
import Login from '@/pages/auth/Login'
import Register from '@/pages/auth/Register'
import ForgotPassword from '@/pages/auth/ForgotPassword'
import ResetPassword from '@/pages/auth/ResetPassword'
import AdminLogin from '@/pages/auth/AdminLogin'

// Pages - Dashboard pages (lazy loaded)
const Dashboard = lazy(() => import('@/pages/dashboard/Dashboard'))
const AdminDashboard = lazy(() => import('@/pages/dashboard/AdminDashboard'))
const BookingPage = lazy(() => import('@/pages/BookingPage'))
const Legal = lazy(() => import('@/pages/Legal'))

// Guards
import PrivateRoute from '@/components/common/PrivateRoute'
import AdminRoute from '@/components/common/AdminRoute'

import { useReveal } from '@/hooks/useReveal'

export default function App() {
  const location = useLocation()
  const navigate = useNavigate()
  useReveal()
  const dispatch = useDispatch()
  const { token, user, loadingMe, isAuthenticated } = useSelector((s) => s.auth)

  // Fetch current user details if token is present but user details are not yet loaded
  useEffect(() => {
    if (token && !user && !loadingMe) {
      dispatch(getMe())
    }
  }, [token, dispatch])

  // Auto-redirect based on user role after successful login
  useEffect(() => {
    if (isAuthenticated && user) {
      // Only redirect from auth pages
      if (location.pathname === '/auth/login' || location.pathname === '/admin/login') {
        if (user.role === 'admin') {
          console.log('[APP] 🔐 Admin user detected, redirecting to admin dashboard...')
          navigate('/admin', { replace: true })
        } else {
          console.log('[APP] 👤 Regular user logged in, redirecting to booking form...')
          navigate('/contact?book=true', { replace: true })
        }
      }
    }
  }, [isAuthenticated, user, location.pathname, navigate])

  // Init Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.6,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    })
    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)
    return () => lenis.destroy()
  }, [])

  // Cursor tracking - optimized for performance
  useEffect(() => {
    const cursor = document.getElementById('cursor')
    const ring = document.getElementById('cursor-ring')
    if (!cursor || !ring) return

    cursor.style.willChange = 'transform'
    ring.style.willChange = 'transform'

    let mx = 0, my = 0, rx = 0, ry = 0

    const onMove = (e) => {
      mx = e.clientX; my = e.clientY
      cursor.style.transform = `translate(${mx}px, ${my}px)`
    }

    let raf
    const animRing = () => {
      rx += (mx - rx) * 0.15
      ry += (my - ry) * 0.15
      ring.style.transform = `translate(${rx}px, ${ry}px)`
      raf = requestAnimationFrame(animRing)
    }
    animRing()

    document.addEventListener('mousemove', onMove, { passive: true })
    const addHover = () => document.body.classList.add('cursor-hover')
    const removeHover = () => document.body.classList.remove('cursor-hover')
    const interactables = document.querySelectorAll('a, button, [data-cursor]')
    interactables.forEach(el => {
      el.addEventListener('mouseenter', addHover)
      el.addEventListener('mouseleave', removeHover)
    })

    return () => {
      document.removeEventListener('mousemove', onMove)
      cursor.style.willChange = 'auto'
      ring.style.willChange = 'auto'
      cancelAnimationFrame(raf)
    }
  }, [location])

  const isDashboard = location.pathname.startsWith('/dashboard') || location.pathname.startsWith('/admin')
  const isAuth = location.pathname.startsWith('/auth')

  return (
    <>
      <div id="cursor" />
      <div id="cursor-ring" />
      <ScrollProgress />

      {!isDashboard && !isAuth && <Navbar />}

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          {/* Public */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/services" element={<Services />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/cv" element={<Resume />} />
          <Route
            path="/legal"
            element={
              <Suspense fallback={<Loader />}>
                <Legal />
              </Suspense>
            }
          />
          <Route path="/privacy-policy" element={<Navigate to="/legal" replace />} />

          {/* Auth */}
          <Route path="/auth/login" element={<Login />} />
          <Route path="/auth/register" element={<Register />} />
          <Route path="/auth/forgot-password" element={<ForgotPassword />} />
          <Route path="/auth/reset-password/:token" element={<ResetPassword />} />
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Protected */}
          <Route 
            path="/booking" 
            element={
              <PrivateRoute>
                <Suspense fallback={<Loader />}>
                  <BookingPage />
                </Suspense>
              </PrivateRoute>
            } 
          />
          <Route 
            path="/dashboard/*" 
            element={
              <PrivateRoute>
                <Suspense fallback={<Loader />}>
                  <Dashboard />
                </Suspense>
              </PrivateRoute>
            } 
          />
          <Route 
            path="/admin/*" 
            element={
              <AdminRoute>
                <Suspense fallback={<Loader />}>
                  <AdminDashboard />
                </Suspense>
              </AdminRoute>
            } 
          />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>

      {!isDashboard && !isAuth && <Footer />}
      {!isDashboard && !isAuth && <WhatsAppChatButton />}
    </>
  )
}
