import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { RiExternalLinkLine, RiGithubLine, RiArrowLeftLine } from 'react-icons/ri'
import PageWrapper from '@/components/layout/PageWrapper'
import ProjectCard from '@/components/ui/ProjectCard'
import api from '@/utils/api'
import OptimizedImage from '@/components/ui/OptimizedImage'

export default function ProjectDetail() {
  const { slug } = useParams()
  const [project, setProject] = useState(null)
  const [related, setRelated] = useState([])

  useEffect(() => {
    let mounted = true
    async function fetchProject() {
      try {
        const res = await api.get(`/projects/${slug}`)
        if (!mounted) return
        const proj = res.data?.data
        setProject(proj)

        // Fetch other projects to build related list
        const other = await api.get('/projects?limit=6')
        if (!mounted) return
        const list = other.data?.projects || other.data?.data || []
        setRelated(list.filter((p) => p.slug !== slug).slice(0, 2))
      } catch (err) {
        console.error('[ProjectDetail] fetch error', err)
      }
    }
    fetchProject()
    return () => { mounted = false }
  }, [slug])

  if (!project) {
    return (
      <PageWrapper>
        <div className="section-padding min-h-screen flex flex-col items-center justify-center text-center">
          <h1 className="font-display text-4xl text-cream mb-4">Project Not Found</h1>
          <Link to="/projects" className="btn-ghost mt-6">← Back to Projects</Link>
        </div>
      </PageWrapper>
    )
  }

  return (
    <PageWrapper>
      {/* Hero Banner */}
      <div className={`relative min-h-[55vh] bg-gradient-to-br ${project.gradient || 'from-primary-deep to-primary'} flex items-end overflow-hidden`}>
        {project.image && (
          <OptimizedImage
            src={project.image}
            alt={project.title}
            className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay"
          />
        )}
        <div className="absolute inset-0 flex items-center justify-center font-display text-[20rem] font-light text-white/5 select-none leading-none">
          {project.title[0]}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/40 to-transparent" />
        <div className="relative z-10 section-padding w-full pb-16 pt-40">
          <Link to="/projects" className="flex items-center gap-2 text-slate text-xs tracking-widest uppercase hover:text-secondary transition-colors mb-8">
            <RiArrowLeftLine /> All Projects
          </Link>
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags?.map((t) => <span key={t} className="tag">{t}</span>)}
          </div>
          <h1 className="font-display text-5xl md:text-6xl font-light text-cream leading-tight max-w-2xl">
            {project.title}
          </h1>
        </div>
      </div>

      {/* Content + Sidebar */}
      <div className="section-padding">
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-16">
          {/* Main content */}
          <div>
            <div className="reveal">
              <h2 className="font-display text-2xl text-cream mb-4">Project Overview</h2>
              <div className="divider" />
              <p className="text-slate leading-relaxed mb-8">{project.longDescription}</p>
            </div>

            {/* Features */}
            <div className="reveal reveal-delay-1">
              <h2 className="font-display text-2xl text-cream mb-6">Key Features</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-12">
                {project.features?.map((f, i) => (
                  <div key={i} className="flex items-start gap-3 glass-card p-4">
                    <span className="text-secondary mt-0.5 flex-shrink-0">◈</span>
                    <span className="text-slate text-sm">{f}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack */}
            <div className="reveal reveal-delay-2">
              <h2 className="font-display text-2xl text-cream mb-6">Tech Stack</h2>
              <div className="flex flex-wrap gap-3 mb-12">
                {project.tech?.map((t) => (
                  <span key={t} className="glass-card px-5 py-2.5 text-sm text-body-text hover:text-secondary hover:border-secondary/30 transition-colors cursor-default">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Challenges */}
            {project.challenges && (
              <div className="reveal reveal-delay-3">
                <h2 className="font-display text-2xl text-cream mb-4">Challenges & Solutions</h2>
                <div className="divider" />
                <p className="text-slate leading-relaxed mb-12">{project.challenges}</p>
              </div>
            )}

          </div>

          {/* Sticky Sidebar */}
          <div className="xl:sticky xl:top-28 self-start space-y-4">
            <div className="glass-card p-6">
              <h3 className="font-display text-lg text-cream mb-4">Project Links</h3>
              <div className="space-y-3">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary w-full justify-center">
                    <span>Live Demo</span>
                    <RiExternalLinkLine />
                  </a>
                )}
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost w-full justify-center">
                    <RiGithubLine /> Source Code
                  </a>
                )}
              </div>
            </div>

            <div className="glass-card p-6">
              <h3 className="font-display text-lg text-cream mb-4">Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {project.tech?.map((t) => <span key={t} className="tag">{t}</span>)}
              </div>
            </div>

            <div className="glass-card p-6">
              <h3 className="font-display text-lg text-cream mb-3">Need something similar?</h3>
              <p className="text-slate text-sm mb-4">Let's discuss your project requirements.</p>
              <Link to="/contact" className="btn-primary w-full justify-center">
                <span>Get in Touch</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Gallery Section */}
        {project.gallery && project.gallery.length > 0 && (
          <div className="mt-24 reveal">
            <div className="section-label">Gallery</div>
            <h2 className="section-title">Project <em>Screenshots</em></h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.gallery.map((img, idx) => (
                <div key={idx} className="glass-card overflow-hidden aspect-video border border-glass-border bg-dark/50">
                  <OptimizedImage
                    src={img}
                    alt={`${project.title} screenshot ${idx + 1}`}
                    className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Related Projects */}
        {related.length > 0 && (
          <div className="mt-24">
            <div className="section-label">More Work</div>
            <h2 className="section-title">Similar <em>Projects</em></h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
            </div>
          </div>
        )}
      </div>
    </PageWrapper>
  )
}
