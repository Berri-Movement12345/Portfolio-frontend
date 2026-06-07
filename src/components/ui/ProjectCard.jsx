import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { RiExternalLinkLine, RiArrowRightLine } from 'react-icons/ri'

export default function ProjectCard({ project, index = 0 }) {
  return (
    <motion.div
      className="glass-card group overflow-hidden reveal h-full flex flex-col"
      style={{ transitionDelay: `${index * 100}ms` }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
    >
      <div className="p-6 sm:p-8 flex flex-col flex-1 min-h-[280px]">
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags?.map((tag) => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>

        <h3 className="font-display text-xl text-cream mb-3 group-hover:text-secondary transition-colors">
          {project.title}
        </h3>

        <p className="text-slate text-sm leading-relaxed flex-1 mb-6">
          {project.description}
        </p>

        <div className="flex items-center justify-between gap-4 mt-auto pt-4 border-t border-glass-border/60">
          <Link
            to={`/projects/${project.slug}`}
            className="text-xs tracking-[0.1em] uppercase text-secondary flex items-center gap-2 hover:gap-3 transition-all"
          >
            Case Study <RiArrowRightLine />
          </Link>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs tracking-[0.1em] uppercase text-cream hover:text-secondary flex items-center gap-1.5 transition-all"
            >
              Live Site <RiExternalLinkLine />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  )
}
