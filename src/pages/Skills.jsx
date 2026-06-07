import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import PageWrapper from '@/components/layout/PageWrapper'
import SectionHero from '@/components/ui/SectionHero'
import SkillItem from '@/components/ui/SkillItem'
import { techStack } from '@/data'
import api from '@/utils/api'

// Static fallback used only if the API is unreachable
const FALLBACK_SKILLS = [
  {
    _id: 'fallback-frontend',
    category: 'Frontend',
    icon: '⬡',
    skills: [
      { name: 'React', level: 72, years: 3 },
      { name: 'CSS / Vanilla CSS', level: 63, years: 3 },
      { name: 'Tailwind CSS', level: 52, years: 2 },
      { name: 'JavaScript (ES6+)', level: 75, years: 3 },
      { name: 'Responsive Web Design', level: 70, years: 3 },
    ],
  },
  {
    _id: 'fallback-backend',
    category: 'Backend',
    icon: '◈',
    skills: [
      { name: 'Node.js', level: 73, years: 3 },
      { name: 'Express', level: 62, years: 3 },
      { name: 'MongoDB / Mongoose', level: 82, years: 3 },
      { name: 'REST API Design', level: 62, years: 3 },
    ],
  },
  {
    _id: 'fallback-tools',
    category: 'Design & Tools',
    icon: '❋',
    skills: [
      { name: 'Git / GitHub', level: 77, years: 5 },
      { name: 'VS Code', level: 99, years: 5 },
      { name: 'Postman', level: 62, years: 4 },
    ],
  },
]

export default function Skills() {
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
      .catch((err) => {
        console.warn('[Skills] API unavailable, using fallback data:', err.message)
      })
    return () => { mounted = false }
  }, [])

  return (
    <PageWrapper>
      <SectionHero
        label="Technical Expertise"
        title={`Mastery across <em class="italic text-secondary">the full</em> stack`}
        subtitle="Five years of hands-on experience across frontend, backend, cloud infrastructure, and design tools."
      />

      {/* All Skill Categories */}
      <section className="section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat._id || cat.id || cat.category}
              className="glass-card p-8 relative overflow-hidden group reveal"
              style={{ transitionDelay: `${i * 100}ms` }}
              whileHover={{ borderColor: 'rgba(15,76,92,0.5)' }}
            >
              {/* Top accent */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-secondary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

              <div className="flex items-center gap-3 mb-8">
                <span className="text-2xl text-secondary">{cat.icon}</span>
                <h2 className="font-display text-xl text-cream">{cat.category || cat.title}</h2>
              </div>

              {cat.skills
                .filter((skill) => skill.name !== 'AI')
                .map((skill) => (
                  <SkillItem key={skill.name} name={skill.name} years={skill.years} />
                ))}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Floating Tech Cards */}
      <section className="section-padding bg-primary/5">
        <div className="section-label">All Technologies</div>
        <h2 className="section-title">Tools of the <em>trade</em></h2>
        <div className="flex flex-wrap gap-3 reveal">
          {[
            'React.js', 'React Router', 'JavaScript', 'HTML5', 'CSS3',
            'Node.js', 'Express.js', 'REST APIs', 'WebSockets', 'Mongoose',
            'MongoDB', 'Redis', 'Docker', 'VS Code',
            'Vercel', 'Render', 'GitHub Actions', 'Tailwind CSS',
          ].map((tech) => (
            <motion.span
              key={tech}
              className="glass-card px-4 py-2.5 text-sm text-body-text cursor-default"
              whileHover={{ borderColor: 'rgba(201,183,156,0.4)', color: '#C9B79C', y: -2 }}
              transition={{ duration: 0.2 }}
            >
              {tech}
            </motion.span>
          ))}
        </div>
      </section>

    </PageWrapper>
  )
}
