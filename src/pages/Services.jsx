import { Link } from 'react-router-dom'
import PageWrapper from '@/components/layout/PageWrapper'
import SectionHero from '@/components/ui/SectionHero'
import ServiceCard from '@/components/ui/ServiceCard'
import api from '@/utils/api'
import { useEffect, useState } from 'react'

const processSteps = [
  { num: '01', title: 'Discovery', desc: 'We start with a deep dive into your goals, target audience, and technical requirements.' },
  { num: '02', title: 'Planning', desc: 'A detailed roadmap, technical spec, and timeline are created before a single line of code.' },
  { num: '03', title: 'Design', desc: 'High-fidelity Figma designs and interactive prototypes are created for your approval.' },
  { num: '04', title: 'Development', desc: 'Clean, scalable code built incrementally with regular demos and feedback loops.' },
  { num: '05', title: 'Testing', desc: 'Comprehensive QA, cross-browser testing, performance audits, and accessibility checks.' },
  { num: '06', title: 'Launch & Support', desc: 'Smooth deployment with monitoring, post-launch support, and optional maintenance.' },
]

export default function Services() {
  return (
    <PageWrapper>
      <SectionHero
        label="What I Offer"
        title={`Services built for <em class="italic text-secondary">modern</em> businesses`}
        subtitle="From concept to deployment, I provide end-to-end development services tailored to your needs."
      />

      {/* Services Grid */}
          <section className="section-padding">
            <ServiceGrid />
          </section>

      {/* Process */}
      <section className="section-padding bg-primary/5">
        <div className="section-label">My Approach</div>
        <h2 className="section-title">The development <em>process</em></h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {processSteps.map((step, i) => (
            <div key={step.num} className={`glass-card p-8 reveal reveal-delay-${i % 3}`}>
              <div className="font-display text-4xl text-secondary/20 font-light mb-4">{step.num}</div>
              <h3 className="font-display text-xl text-cream mb-3">{step.title}</h3>
              <p className="text-slate text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding text-center">
        <div className="max-w-xl mx-auto reveal">
          <h2 className="font-display text-3xl text-cream mb-4">Ready to get started?</h2>
          <p className="text-slate mb-8">Let's discuss your project and build something remarkable together.</p>
          <Link to="/contact" className="btn-primary inline-flex">
            <span>Start a Project</span>
          </Link>
        </div>
      </section>
    </PageWrapper>
  )
}

function ServiceGrid() {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let mounted = true
    
    api.get('/services')
      .then((res) => {
        if (!mounted) return
        // Handle both response structures for robustness
        const serviceData = res.data?.data || res.data?.services || res.data || []
        setServices(Array.isArray(serviceData) ? serviceData : [])
        setError(null)
      })
      .catch((err) => {
        if (!mounted) return
        console.error('[Services] Failed to fetch services:', err.message)
        setError(err.message)
      })
      .finally(() => {
        if (mounted) setLoading(false)
      })
    
    return () => { mounted = false }
  }, [])

  return (
    <>
      {loading && (
        <div className="text-center py-20">
          <div className="inline-block animate-spin h-8 w-8 border-2 border-secondary border-t-transparent rounded-full" />
          <p className="text-slate mt-4">Loading services...</p>
        </div>
      )}
      
      {error && !loading && (
        <div className="text-center py-20">
          <p className="text-red-400 mb-2">Failed to load services</p>
          <p className="text-slate text-sm">{error}</p>
        </div>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-glass-border">
          {services.map((s, i) => (
            <ServiceCard key={s._id || s.id || i} service={s} index={i} />
          ))}
        </div>
      )}

      {!loading && !error && services.length === 0 && (
        <div className="text-center py-20 text-slate">
          No services available at the moment.
        </div>
      )}
    </>
  )
}
