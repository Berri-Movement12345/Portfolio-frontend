import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import PageWrapper from '@/components/layout/PageWrapper'
import SectionHero from '@/components/ui/SectionHero'
import CVViewer from '@/components/sections/CVViewer'
import { developerInfo, education, selfLearning, skillCategories as FALLBACK_SKILLS, experiences } from '@/data'
import SkillItem from '@/components/ui/SkillItem'
import OptimizedImage from '@/components/ui/OptimizedImage'
import api from '@/utils/api'

const funFacts = [
  { emoji: '☕', fact: '1,200+ cups of coffee consumed' },
  { emoji: '🌍', fact: 'Worked with clients across 15 countries' },
  { emoji: '📦', fact: '200+ npm packages published' },
  { emoji: '⭐', fact: '12k+ GitHub stars earned' },
  { emoji: '🎤', fact: '8 tech conferences spoken at' },
  { emoji: '📝', fact: '50+ technical articles written' },
]

export default function About() {
  const [skillCategories, setSkillCategories] = useState(FALLBACK_SKILLS)

  useEffect(() => {
    let mounted = true
    api.get('/skills')
      .then((res) => {
        if (!mounted) return
        const data = res.data?.data || res.data || []
        if (Array.isArray(data) && data.length > 0) {
          setSkillCategories(data)
        }
      })
      .catch(() => { /* silently keep fallback */ })
    return () => { mounted = false }
  }, [])

  return (
    <PageWrapper>
      <SectionHero
        label="The Person Behind The Code"
        title={`Building the web, <em class="italic text-secondary">one elegant</em><br/>line at a time`}
        subtitle={developerInfo.bio}
      />

      {/* ─── Main Bio ───────────────────────────────── */}
      <section className="section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Visual */}
          <div
            className="relative reveal opacity-0 animate-fade-in-slide"
          >
            <div className="aspect-[3/4] bg-gradient-to-br from-primary-deep to-primary border border-glass-border relative overflow-hidden max-w-sm mx-auto">
              <OptimizedImage
                src="/image/IMG-20260102-WA0009(1).jpg"
                alt="Profile portrait"
                className="w-full h-full object-cover"
              />
              {/* Decorative corners */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-secondary" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-secondary" />
            </div>
            {/* Badge */}
            <div className="absolute -bottom-6 -right-6 bg-secondary text-dark p-6 text-center">
              <span className="font-display text-3xl font-medium block leading-none">2</span>
              <span className="text-xs tracking-widest uppercase block mt-1">Years<br/>Expertise</span>
            </div>
          </div>

          {/* Text */}
          <div className="reveal reveal-delay-1">
            <div className="section-label">My Story</div>
            <h2 className="font-display text-3xl text-cream font-light leading-snug mb-6">
              Passionate about crafting <em className="italic text-secondary">exceptional</em> digital experiences
            </h2>
            <div className="divider" />
            <p className="text-slate leading-relaxed mb-4">{developerInfo.bio}</p>
            <p className="text-slate leading-relaxed mb-4">{developerInfo.longBio}</p>
            <p className="text-slate leading-relaxed mb-8">
              I believe great software is the intersection of engineering rigor and design empathy. Every pixel, every function, every API endpoint is an opportunity to do something beautifully.
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              {['React', 'Node.js', 'Express.js', 'AI', 'MongoDB'].map((s) => (
                <span key={s} className="tag">{s}</span>
              ))}
            </div>
            <Link to="/resume" className="btn-primary inline-flex">
              <span>View My CV</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── CV Viewer Section ──────────────────────── */}
      <section id="cv-section" className="section-padding bg-primary/5">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="section-label">Professional Document</div>
            <h2 className="section-title">My Curriculum <em>Vitae</em></h2>
            <p className="text-slate max-w-2xl mx-auto mt-4">
              View my complete CV below. Scroll through the embedded document or download it as a PDF for your records.
            </p>
          </div>
          <CVViewer viewMode="iframe" className="rounded-lg overflow-hidden" />
        </div>
      </section>

      {/* ─── Skills Overview ────────────────────────── */}
      <section className="section-padding">
        <div className="section-label">Technical Proficiency</div>
        <h2 className="section-title">Skills that <em>drive</em> results</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {skillCategories.slice(0, 2).map((cat, i) => (
            <div key={cat._id || cat.id} className={`reveal reveal-delay-${i}`}>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-xl text-secondary">{cat.icon}</span>
                <h3 className="font-display text-lg text-cream">{cat.category || cat.title}</h3>
              </div>
              {cat.skills
                .filter((skill) => skill.name !== 'AI')
                .map((skill) => (
                  <SkillItem key={skill.name} name={skill.name} years={skill.years} />
                ))}
            </div>
          ))}
        </div>
      </section>

      {/* ─── Experience Timeline ─────────────────────── */}
      <section className="section-padding">
        <div className="section-label">Career Path</div>
        <h2 className="section-title">The journey <em>so far</em></h2>
        <div className="relative pl-8 border-l border-gradient-to-b from-transparent via-primary to-transparent" style={{ borderImageSlice: 1, borderImageSource: 'linear-gradient(to bottom, transparent, #0f4c5c, #C9B79C, transparent)' }}>
          {experiences.map((exp, i) => (
            <div
              key={exp.id}
              className="relative pb-14 pl-10 reveal opacity-0 animate-fade-in"
              style={{ animationDelay: `${i * 100}ms`, animationFillMode: 'forwards' }}
            >
              {/* Dot */}
              <div className="absolute -left-[2.45rem] top-1 w-4 h-4 border border-primary bg-dark rounded-full transition-all duration-300 hover:bg-secondary hover:border-secondary hover:shadow-glow-sand" />

              <div className="font-mono text-xs text-secondary tracking-widest uppercase mb-1">{exp.period}</div>
              <h3 className="font-display text-xl text-cream mb-0.5">{exp.title}</h3>
              <div className="text-primary-light text-sm mb-4">{exp.company} — {exp.location}</div>
              <p className="text-slate text-sm leading-relaxed mb-4">{exp.description}</p>
              <div className="flex flex-wrap gap-2">
                {exp.tech.map((t) => (
                  <span key={t} className="border border-glass-border text-slate text-xs px-3 py-0.5 hover:border-secondary hover:text-secondary transition-colors">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Education ──────────────────────────────── */}
      <section className="section-padding bg-primary/5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Education */}
          <div>
            <div className="section-label">Education</div>
            <h2 className="section-title !text-3xl">Academic <em>Background</em></h2>
            <div className="space-y-6">
              {education.map((edu, i) => (
                <div key={edu.id} className={`glass-card p-6 reveal reveal-delay-${i}`}>
                  <div className="font-mono text-xs text-secondary tracking-widest uppercase mb-2">{edu.period}</div>
                  <h3 className="font-display text-lg text-cream mb-1">{edu.degree}</h3>
                  <div className="text-slate text-sm">{edu.institution}</div>
                  <div className="tag mt-3 inline-block">{edu.grade}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Projects and Self-Learning */}
          <div>
            <div className="section-label">Practical Experience</div>
            <h2 className="section-title !text-3xl">Projects & <em>Self-Learning</em></h2>
            <div className="space-y-4">
              {selfLearning.map((proj, i) => (
                <div key={proj.id} className={`flex items-start gap-4 p-5 glass-card reveal reveal-delay-${i}`}>
                  <span className="text-secondary text-lg flex-shrink-0 mt-0.5">◈</span>
                  <div>
                    <h4 className="text-cream text-base font-display font-medium">{proj.title}</h4>
                    <div className="text-secondary text-xs font-mono mt-1">{proj.skills}</div>
                    <p className="text-slate text-xs mt-2 leading-relaxed">{proj.description}</p>
                    <div className="text-slate/60 text-[10px] font-mono mt-2">{proj.year}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Fun Facts ──────────────────────────────── */}
      <section className="section-padding">
        <div className="section-label">Beyond The Screen</div>
        <h2 className="section-title">Fun <em>facts</em></h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {funFacts.map((f, i) => (
            <div
              key={i}
              className={`glass-card p-6 reveal reveal-delay-${i % 4} transition-all duration-300 hover:border-secondary hover:border-opacity-30 hover:-translate-y-1`}
            >
              <span className="text-3xl block mb-3">{f.emoji}</span>
              <p className="text-slate text-sm leading-relaxed">{f.fact}</p>
            </div>
          ))}
        </div>
      </section>
    </PageWrapper>
  )
}
