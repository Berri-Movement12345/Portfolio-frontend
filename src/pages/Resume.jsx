import { Link } from 'react-router-dom'
import PageWrapper from '@/components/layout/PageWrapper'
import SectionHero from '@/components/ui/SectionHero'
import CVViewer from '@/components/sections/CVViewer'
import { developerInfo } from '@/data'
import { RiArrowLeftLine } from 'react-icons/ri'

export default function Resume() {
  return (
    <PageWrapper>
      <div className="relative pt-12 pb-6 px-6 md:px-16 lg:px-24">
        <Link 
          to="/about" 
          className="inline-flex items-center gap-2 text-slate hover:text-secondary text-xs tracking-widest uppercase transition-colors duration-300"
          data-cursor
        >
          <RiArrowLeftLine className="text-sm" />
          <span>Back to About</span>
        </Link>
      </div>

      <SectionHero
        label="Professional Document"
        title={`Curriculum <em class="italic text-secondary">Vitae</em>`}
        subtitle="Full stack engineer specializing in premium React web applications, scalable backend architectures, and high-performance development."
      />

      <section className="px-6 md:px-16 lg:px-24 pb-24">
        <div className="max-w-5xl mx-auto">
          <div className="glass-card p-6 md:p-8 rounded-2xl relative overflow-hidden border border-glass-border">
            {/* CV Viewer Integration */}
            <CVViewer className="w-full" />
          </div>
        </div>
      </section>
    </PageWrapper>
  )
}
