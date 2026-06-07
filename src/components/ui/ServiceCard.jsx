import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function ServiceCard({ service, index = 0 }) {
  return (
    <motion.div
      className="bg-dark p-10 relative overflow-hidden group reveal flex flex-col"
      style={{ transitionDelay: `${index * 80}ms` }}
      whileHover={{ backgroundColor: 'rgba(15,76,92,0.15)' }}
      transition={{ duration: 0.3 }}
    >
      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

      <span className="absolute top-4 right-6 font-display text-5xl font-light text-secondary/10 leading-none select-none">
        {service.num}
      </span>

      <div className="text-2xl text-primary-light mb-6 relative">{service.icon}</div>
      <h3 className="font-display text-xl text-cream mb-3">{service.title}</h3>
      <p className="text-slate text-sm leading-relaxed mb-6 flex-grow">{service.description}</p>

      <ul className="space-y-1.5 mb-8">
        {service.features?.map((f) => (
          <li key={f} className="text-xs text-slate flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-secondary flex-shrink-0" />
            {f}
          </li>
        ))}
      </ul>

      <div className="mt-auto">
        <Link
          to="/contact"
          className="text-xs tracking-widest uppercase text-slate hover:text-secondary transition-colors"
        >
          Enquire →
        </Link>
      </div>
    </motion.div>
  )
}
