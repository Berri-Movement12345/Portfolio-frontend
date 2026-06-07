import { motion } from 'framer-motion'
import PageWrapper from '@/components/layout/PageWrapper'
import SectionHero from '@/components/ui/SectionHero'
import { experiences, education, selfLearning } from '@/data'

export default function Experience() {
  return (
    <PageWrapper>
      <SectionHero
        label="Career Timeline"
        title={`The journey <em class="italic text-secondary">so far</em>`}
        subtitle="Five years of building, shipping, and scaling digital products across startups and enterprises."
      />

      {/* Work Experience */}
      <section className="section-padding">
        <div className="section-label">Work History</div>
        <h2 className="section-title">Professional <em>Experience</em></h2>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary to-secondary opacity-40" />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.id}
              className="relative pl-12 pb-16 reveal"
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              {/* Timeline dot */}
              <motion.div
                className="absolute left-[-7px] top-1.5 w-3.5 h-3.5 border border-primary bg-dark rounded-full"
                whileInView={{ borderColor: '#C9B79C', backgroundColor: '#0f4c5c' }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 + 0.3 }}
              />

              {/* Type badge */}
              <div className="flex items-center gap-3 mb-2">
                <div className="font-mono text-xs text-secondary tracking-widest uppercase">{exp.period}</div>
                <span className={`text-[0.6rem] px-2 py-0.5 tracking-widest uppercase border ${
                  exp.type === 'full-time'
                    ? 'border-primary/50 text-primary-light'
                    : 'border-secondary/30 text-secondary'
                }`}>
                  {exp.type}
                </span>
              </div>

              <h3 className="font-display text-2xl text-cream leading-tight mb-1">{exp.title}</h3>
              <div className="text-primary-light text-sm mb-5">
                {exp.company} · {exp.location}
              </div>

              <p className="text-slate text-sm leading-relaxed mb-5">{exp.description}</p>

              {/* Achievements */}
              {exp.achievements?.length > 0 && (
                <ul className="mb-5 space-y-2">
                  {exp.achievements.map((a, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm text-body-text">
                      <span className="text-secondary mt-1 flex-shrink-0">→</span>
                      {a}
                    </li>
                  ))}
                </ul>
              )}

              {/* Tech stack */}
              <div className="flex flex-wrap gap-2">
                {exp.tech.map((t) => (
                  <span key={t} className="border border-glass-border text-slate text-xs px-3 py-1 hover:border-secondary hover:text-secondary transition-all duration-200">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Education & Certs side by side */}
      <section className="section-padding bg-primary/5">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <div className="section-label">Education</div>
            <h2 className="section-title !text-3xl">Academic <em>Background</em></h2>
            <div className="space-y-4">
              {education.map((edu, i) => (
                <div key={edu.id} className={`glass-card p-7 reveal reveal-delay-${i}`}>
                  <div className="font-mono text-xs text-secondary tracking-widest uppercase mb-2">{edu.period}</div>
                  <h3 className="font-display text-lg text-cream mb-1">{edu.degree}</h3>
                  <div className="text-slate text-sm mb-3">{edu.institution}</div>
                  <span className="tag">{edu.grade}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="section-label">Practical Experience</div>
            <h2 className="section-title !text-3xl">Projects & <em>Self-Learning</em></h2>
            <div className="space-y-4">
              {selfLearning.map((proj, i) => (
                <div key={proj.id} className={`glass-card p-7 flex items-start gap-4 reveal reveal-delay-${i}`}>
                  <div className="w-10 h-10 border border-secondary/30 flex items-center justify-center text-secondary flex-shrink-0">
                    ◈
                  </div>
                  <div>
                    <h4 className="text-cream text-base font-display font-medium mb-1">{proj.title}</h4>
                    <div className="text-secondary text-xs font-mono mb-2">{proj.skills}</div>
                    <p className="text-slate text-xs leading-relaxed mb-2">{proj.description}</p>
                    <div className="text-slate/60 text-[10px] font-mono">{proj.year}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  )
}
