import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

import PageWrapper from '@/components/layout/PageWrapper'
import { techStack, testimonials as FALLBACK_TESTIMONIALS } from '@/data'
import api from '@/utils/api'
import { useCounter } from '@/hooks/useCounter'
import ProjectCard from '@/components/ui/ProjectCard'
import TestimonialCard from '@/components/ui/TestimonialCard'
import ServiceCard from '@/components/ui/ServiceCard'

// Static fallback — guarantees featured projects show on home even when API is loading
const FALLBACK_FEATURED = [
  {
    _id: 'static-jaufoods',
    title: 'Jau Foods',
    slug: 'jau-foods',
    category: 'fullstack',
    tags: ['E-Commerce', 'Food & Beverage'],
    description:
      'Full-stack e-commerce platform for JauFoods—honouring Nigerian culinary heritage with streamlined online ordering and mobile-first checkout.',
    image: '/projects/jaufoods.png',
    liveUrl: 'https://jaufoods.com.ng',
    githubUrl: 'https://github.com/jaufoods',
    featured: true,
    gradient: 'from-[#1a2a1a] to-[#2d4a2d]',
  },
  {
    _id: 'static-wearenotthugs',
    title: 'We Are Not Thugs',
    slug: 'we-are-not-thugs',
    category: 'fullstack',
    tags: ['Streetwear', 'E-Commerce'],
    description:
      'Streetwear e-commerce and brand platform for We Are Not Thugs—bold storytelling, limited-drop merchandising, and a fast immersive storefront.',
    image: '/projects/wearenotthugs.png',
    liveUrl: 'https://wearenotthugs.com',
    githubUrl: 'https://github.com/wearenotthugs',
    featured: true,
    gradient: 'from-primary-deep to-primary',
  },
  {
    _id: 'static-detobanis',
    title: 'Detobanis',
    slug: 'detobanis-com',
    category: 'fullstack',
    tags: ['Luxury', 'Fashion'],
    description:
      'Luxury fashion e-commerce for Detobanis—editorial lookbooks, flagship collections, and a refined purchase journey for a global audience.',
    image: '/projects/detobanis.png',
    liveUrl: 'https://detobanis.com',
    featured: true,
    gradient: 'from-[#0f2847] to-[#1a3a5c]',
  },
]

// ─── Typing animation ─────────────────────────────────
const phrases = [
  'Building React applications.',
  'Crafting APIs with Node.js.',
  'Designing beautiful UIs.',
  'Optimizing for performance.',
  'Shipping production-ready code.',
]

function TypeWriter() {
  const [text, setText] = useState('')
  const [phaseIdx, setPhaseIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    const current = phrases[phaseIdx]
    timerRef.current = setTimeout(() => {
      if (!deleting) {
        setText(current.slice(0, text.length + 1))
        if (text.length === current.length) {
          setTimeout(() => setDeleting(true), 1200)
        }
      } else {
        setText(current.slice(0, text.length - 1))
        if (text.length === 0) {
          setDeleting(false)
          setPhaseIdx((i) => (i + 1) % phrases.length)
        }
      }
    }, deleting ? 30 : 60)
    return () => clearTimeout(timerRef.current)
  }, [text, deleting, phaseIdx])

  return (
    <div className="font-mono text-sm text-slate mt-4 h-6">
      <span className="text-secondary">{text}</span>
      <span className="text-secondary animate-pulse">|</span>
    </div>
  )
}

// ─── Stats counter ─────────────────────────────────────
function StatItem({ value, suffix, label }) {
  const { count, ref } = useCounter(value)
  return (
    <div ref={ref} className="text-right">
      <div className="font-display text-5xl font-light text-cream leading-none">
        {count}<span className="text-secondary">{suffix}</span>
      </div>
      <div className="text-xs tracking-[0.15em] uppercase text-slate mt-1">{label}</div>
    </div>
  )
}

// ─── Hero Background ──────────────────────────────────
function HeroBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.3,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      opacity: Math.random() * 0.4 + 0.1,
    }))

    let animId
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach((p) => {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(201,183,156,${p.opacity})`
        ctx.fill()
      })
      animId = requestAnimationFrame(draw)
    }
    draw()
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight }
    window.addEventListener('resize', resize)
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize) }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />
}

export default function Home() {
  // Start with fallback so cards are visible instantly — API data replaces silently
  const [featuredProjects, setFeaturedProjects] = useState(FALLBACK_FEATURED)
  const [servicesList, setServicesList] = useState([])
  const [testimonialsList, setTestimonialsList] = useState(FALLBACK_TESTIMONIALS)
  // Live stats — derived from API; fallback to static counts until API responds
  const [liveStats, setLiveStats] = useState([
    { id: 1, value: 3, suffix: '', label: 'Projects Delivered' },
    { id: 2, value: 4, suffix: '', label: 'Satisfied Clients' },
    { id: 3, value: 2, suffix: '', label: 'Years Experience' },
    { id: 4, value: 2, suffix: '', label: 'Services Offered' },
  ])

  useEffect(() => {
    let mounted = true

    async function fetchHomeData() {
      try {
        const [projRes, servicesRes, testimonialsRes] = await Promise.allSettled([
          api.get('/projects?featured=true&limit=6'),
          api.get('/services'),
          api.get('/testimonials'),
        ])

        if (!mounted) return

        if (projRes.status === 'fulfilled') {
          const projectData = projRes.value.data?.projects || projRes.value.data?.data || []
          if (Array.isArray(projectData) && projectData.length > 0) {
            setFeaturedProjects(projectData)
          }
        }
        if (servicesRes.status === 'fulfilled') {
          const serviceData = servicesRes.value.data?.data || servicesRes.value.data?.services || []
          setServicesList(Array.isArray(serviceData) ? serviceData : [])
        }
        if (testimonialsRes.status === 'fulfilled') {
          const testimonialData = testimonialsRes.value.data?.data || testimonialsRes.value.data?.testimonials || []
          setTestimonialsList(Array.isArray(testimonialData) ? testimonialData : [])
        }
      } catch (err) {
        console.error('[Home] Error fetching home data', err)
      }
    }

    fetchHomeData()
    return () => { mounted = false }
  }, [])

  // Separately derive live stats from API data
  useEffect(() => {
    let mounted = true
    async function fetchLiveStats() {
      try {
        const [projRes, userRes, servRes] = await Promise.allSettled([
          api.get('/projects'),
          api.get('/users'),
          api.get('/services'),
        ])
        if (!mounted) return
        const projectCount = projRes.status === 'fulfilled'
          ? (projRes.value.data?.count || projRes.value.data?.projects?.length || 3)
          : 3
        const userCount = userRes.status === 'fulfilled'
          ? (userRes.value.data?.count || userRes.value.data?.data?.length || 4)
          : 4
        const serviceCount = servRes.status === 'fulfilled'
          ? (servRes.value.data?.data?.length || 2)
          : 2
        setLiveStats([
          { id: 1, value: projectCount, suffix: '', label: 'Projects Delivered' },
          { id: 2, value: userCount, suffix: '+', label: 'Registered Users' },
          { id: 3, value: 2, suffix: '', label: 'Years Experience' },
          { id: 4, value: serviceCount, suffix: '', label: 'Services Offered' },
        ])
      } catch {}
    }
    fetchLiveStats()
    return () => { mounted = false }
  }, [])

  return (
    <PageWrapper>
      {/* ─── Hero ─────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden px-6 md:px-16 lg:px-24 pt-20">
        {/* Backgrounds */}
        <div className="absolute inset-0 bg-hero-gradient" />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        <HeroBackground />

        {/* Content */}
        <div className="relative z-10 max-w-3xl pt-24">
          <motion.div
            className="section-label mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Full Stack Developer 
          </motion.div>

          <motion.h1
            className="font-display text-hero font-light text-cream leading-[1.05] mb-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Crafting <em className="italic text-secondary">digital</em>
            <br />experiences that<br />matter
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <TypeWriter />
          </motion.div>

          <motion.p
            className="text-body-text mt-6 max-w-lg leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            I build performant, scalable, and beautifully designed web applications — turning complex problems into elegant digital solutions.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4 mt-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <Link to="/projects" className="btn-primary"><span>View Projects</span></Link>
            <Link to="/contact" className="btn-ghost">Hire Me →</Link>
            <Link to="/resume" className="btn-ghost">View CV →</Link>
          </motion.div>

          <motion.div
            className="flex items-center gap-2 mt-6 text-slate text-xs"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse-dot" />
            Available for freelance work
          </motion.div>
        </div>

        {/* Stats — desktop */}
        <motion.div
          className="absolute right-24 top-1/2 -translate-y-1/2 flex-col gap-10 hidden xl:flex"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          {liveStats.map((s) => (
            <StatItem key={s.id} value={s.value} suffix={s.suffix} label={s.label} />
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-slate text-[0.6rem] tracking-[0.2em] uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-secondary to-transparent animate-scroll-line" />
        </div>
      </section>

      {/* ─── Marquee ──────────────────────────────────── */}
      <div className="border-y border-glass-border bg-primary/5 overflow-hidden py-5">
        <div className="flex w-max animate-marquee gap-0">
          {[...techStack, ...techStack].map((t, i) => (
            <span key={i} className="font-mono text-xs text-slate tracking-[0.15em] uppercase px-10 flex items-center gap-3">
              {t}
              <span className="text-secondary text-[0.4rem]">◆</span>
            </span>
          ))}
        </div>
      </div>

      {/* ─── Featured Projects ─────────────────────────── */}
      <section className="section-padding">
        <div className="section-label">Selected Work</div>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <h2 className="section-title !mb-0">Projects that <em>speak</em><br />for themselves</h2>
          <Link to="/projects" className="btn-ghost self-start md:self-auto whitespace-nowrap">
            All Projects →
          </Link>
        </div>

        {/* Project grid — renders immediately from static data, updates silently from API */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((p, i) => (
            <ProjectCard key={p._id || p.id || i} project={p} index={i} />
          ))}
        </div>
      </section>

      {/* ─── Services Snapshot ────────────────────────── */}
      <section className="section-padding bg-primary/5">
        <div className="section-label">What I Offer</div>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <h2 className="section-title !mb-0">Services built for <em>modern</em> businesses</h2>
          <Link to="/services" className="btn-ghost self-start md:self-auto whitespace-nowrap">
            All Services →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-glass-border">
          {servicesList.slice(0, 6).map((s, i) => (
            <ServiceCard key={s._id || s.id || i} service={s} index={i} showPrice={false} />
          ))}
        </div>
      </section>

      {/* ─── Testimonials ─────────────────────────────── */}
      <section className="section-padding bg-section-gradient overflow-hidden">
        <div className="section-label">Client Voices</div>
        <h2 className="section-title">What clients <em>say</em></h2>
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 1, spaceBetween: 20 },
            768: { slidesPerView: 2, spaceBetween: 24 },
            1280: { slidesPerView: 3, spaceBetween: 24 },
          }}
          autoplay={{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
          pagination={{ clickable: true }}
          speed={600}
          grabCursor
          loop={testimonialsList.length > 1}
          className="testimonials-swiper !pb-14"
        >
          {testimonialsList.map((t) => (
            <SwiperSlide key={t._id || t.id} className="!h-auto">
              <TestimonialCard testimonial={t} className="w-full" />
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* ─── Contact CTA ──────────────────────────────── */}
      <section className="section-padding text-center">
        <div className="max-w-2xl mx-auto reveal">
          <div className="section-label justify-center">Ready to Build?</div>
          <h2 className="font-display text-section font-light text-cream leading-tight mb-6">
            Let's create something <em className="italic text-secondary">remarkable</em>
          </h2>
          <p className="text-slate leading-relaxed mb-10">
            Have a project in mind? I'm available for freelance work and exciting collaborations. Let's talk.
          </p>
          <Link to="/contact" className="btn-primary inline-flex">
            <span>Start a Project</span>
          </Link>
        </div>
      </section>
    </PageWrapper>
  )
}
