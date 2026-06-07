import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-dark flex items-center justify-center px-6 text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-hero-gradient opacity-30" />
      <motion.div
        className="relative z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="font-display text-[10rem] font-light text-white/5 leading-none select-none mb-0">404</div>
        <div className="-mt-8 mb-4">
          <h1 className="font-display text-4xl text-cream">Page Not Found</h1>
        </div>
        <p className="text-slate mb-10 max-w-sm mx-auto">
          Looks like this page wandered off into the void. Let's get you back on track.
        </p>
        <Link to="/" className="btn-primary inline-flex">
          <span>Back to Home</span>
        </Link>
      </motion.div>
    </div>
  )
}
