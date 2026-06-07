import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import PageWrapper from '@/components/layout/PageWrapper'
import SectionHero from '@/components/ui/SectionHero'
import ProjectCard from '@/components/ui/ProjectCard'
import { useAPI } from '@/hooks/useAPI'

const filters = [
  { label: 'All', value: 'all' },
  { label: 'Full Stack', value: 'fullstack' },
  { label: 'Frontend', value: 'frontend' },
  { label: 'Backend', value: 'backend' },
  { label: 'UI/UX', value: 'uiux' },
  { label: 'Mobile', value: 'mobile' },
]

// Static fallback — always shows projects even if the API is temporarily down
const FALLBACK_PROJECTS = [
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

export default function Projects() {
  const [active, setActive] = useState('all')
  const { data: rawProjectsList, error, refetch } = useAPI('/projects', {
    initialData: FALLBACK_PROJECTS,   // renders immediately — no spinner ever
    cache: true,
    cacheTime: 10 * 60 * 1000,
  })

  // Always an array; API data takes over from fallback when it arrives
  const projectsList = Array.isArray(rawProjectsList) && rawProjectsList.length > 0
    ? rawProjectsList
    : FALLBACK_PROJECTS

  const filtered = active === 'all'
    ? projectsList
    : projectsList.filter((p) => p.category === active)

  return (
    <PageWrapper>
      <SectionHero
        label="Selected Work"
        title={`Projects that <em class="italic text-secondary">speak</em> for themselves`}
        subtitle="A curated showcase of full-stack applications, APIs, and design systems built with precision."
      />

      <section className="section-padding">

        {/* ── Category Filters ─────────────────────── */}
        <div className="flex flex-wrap gap-3 mb-14">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setActive(f.value)}
              data-cursor
              className={`px-5 py-2 text-xs tracking-[0.1em] uppercase border transition-all duration-300 ${
                active === f.value
                  ? 'border-primary bg-primary/20 text-cream'
                  : 'border-glass-border text-slate hover:border-primary hover:text-cream'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* ── Expertise Boxes Section ────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {/* Box 1: Full Stack Development */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="p-8 glass-card border border-glass-border rounded-lg hover:border-primary/40 transition-all duration-300 group"
          >
            <h3 className="text-xl font-semibold mb-4 text-cream group-hover:text-primary transition-colors">
              Full Stack Development
            </h3>
            <p className="text-slate text-sm leading-relaxed">
              Building robust, scalable applications with modern technologies spanning frontend frameworks, backend APIs, and database architecture.
            </p>
          </motion.div>

          {/* Box 2: Backend & APIs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="p-8 glass-card border border-glass-border rounded-lg hover:border-primary/40 transition-all duration-300 group"
          >
            <h3 className="text-xl font-semibold mb-4 text-cream group-hover:text-primary transition-colors">
              Backend & APIs
            </h3>
            <p className="text-slate text-sm leading-relaxed">
              Designing and developing RESTful APIs, microservices, and server-side solutions with focus on performance and security.
            </p>
          </motion.div>

          {/* Box 3: UI/UX Design */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="p-8 glass-card border border-glass-border rounded-lg hover:border-primary/40 transition-all duration-300 group"
          >
            <h3 className="text-xl font-semibold mb-4 text-cream group-hover:text-primary transition-colors">
              UX Design
            </h3>
            <p className="text-slate text-sm leading-relaxed">
              Crafting intuitive user interfaces and seamless user experiences that combine aesthetic design with functional precision.
            </p>
          </motion.div>

        </div>

        {/* ── Soft Error Banner (grid still shows below) ─ */}
        {error && (
          <div className="flex items-center justify-between gap-4 glass-card p-4 mb-10 border border-amber-500/20 bg-amber-500/[0.04]">
            <p className="text-amber-400/80 text-xs tracking-wide">
              ⚠ Could not reach server — showing your saved projects.
            </p>
            <button
              onClick={refetch}
              className="text-xs text-secondary border border-secondary/30 px-3 py-1.5 rounded hover:bg-secondary/10 transition-colors whitespace-nowrap"
            >
              Retry
            </button>
          </div>
        )}

        {/* ── Project Grid — always visible, no loading gate ─ */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project._id || project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              >
                <ProjectCard project={project} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* ── Empty category state ─────────────────── */}
        {filtered.length === 0 && (
          <div className="text-center py-20 text-slate">
            No projects in this category yet.
          </div>
        )}

      </section>
    </PageWrapper>
  )
}
