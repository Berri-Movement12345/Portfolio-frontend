import { motion } from 'framer-motion'

export default function TestimonialCard({ testimonial, className = '' }) {
  return (
    <motion.div
      className={`glass-card p-6 sm:p-8 h-full min-h-[300px] sm:min-h-[320px] flex flex-col transition-colors duration-300 ${className}`}
      whileHover={{ y: -4, borderColor: 'rgba(201,183,156,0.25)' }}
      transition={{ duration: 0.3 }}
    >
      <div className="font-display text-4xl sm:text-5xl text-primary opacity-40 leading-none mb-3 flex-shrink-0 select-none" aria-hidden>
        "
      </div>
      <p className="text-slate text-sm sm:text-[0.9375rem] leading-relaxed sm:leading-[1.7] italic flex-1 mb-6 text-pretty overflow-hidden">
        {testimonial.text}
      </p>
      <div className="flex items-center gap-3 sm:gap-4 mt-auto pt-4 border-t border-glass-border/60 flex-shrink-0">
        <div
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-display text-cream text-xs sm:text-sm flex-shrink-0 tracking-wide"
          aria-hidden
        >
          {testimonial.initials}
        </div>
        <div className="min-w-0">
          <div className="text-cream text-sm font-medium leading-snug truncate sm:whitespace-normal">
            {testimonial.author}
          </div>
          <div className="text-slate text-xs leading-snug mt-0.5 line-clamp-2">
            {testimonial.role}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
