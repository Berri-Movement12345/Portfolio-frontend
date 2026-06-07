import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { useDispatch, useSelector } from 'react-redux'
import toast from 'react-hot-toast'
import { login, logout } from '@/store/slices/authSlice'
import { RiLockLine, RiShieldUserLine, RiEyeLine, RiEyeOffLine } from 'react-icons/ri'

const schema = z.object({
  email: z.string().email('Please enter a valid administrator email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

export default function AdminLogin() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, isAuthenticated, user } = useSelector((s) => s.auth)
  const [showPass, setShowPass] = useState(false)
  const isSubmitting = useRef(false) // Prevent double submissions

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema)
  })

  // Auto-redirect if already authenticated as admin
  useEffect(() => {
    if (isAuthenticated && user?.role === 'admin') {
      console.log('[ADMIN LOGIN] Already authenticated as admin, redirecting to dashboard...')
      navigate('/admin', { replace: true })
    } else if (isAuthenticated && user?.role !== 'admin') {
      console.log('[ADMIN LOGIN] Non-admin user detected, redirecting to home...')
      navigate('/', { replace: true })
    }
  }, [isAuthenticated, user, navigate])

  const onSubmit = async (data) => {
    // Prevent multiple submissions with ref guard
    if (loading || isSubmitting.current) {
      console.log('[ADMIN LOGIN] Submission blocked - already in progress')
      return
    }
    
    isSubmitting.current = true
    toast.dismiss()
    
    try {
      console.log('[ADMIN LOGIN] Submitting login request...')
      const result = await dispatch(login(data))
      
      if (login.fulfilled.match(result)) {
        const role = result.payload?.user?.role

        if (role === 'admin') {
          console.log('[ADMIN LOGIN] Admin authentication successful')
          toast.success('Admin authentication successful! Welcome to the console.')
          navigate('/admin')
        } else {
          console.log('[ADMIN LOGIN] Access denied - not an admin')
          // Immediately revoke the session — standard users cannot enter the console
          dispatch(logout())
          toast.error('Access Denied: This account does not have administrator privileges.')
        }
      } else {
        const errorMsg = result.payload || 'Authentication failed. Please verify credentials.'
        console.log('[ADMIN LOGIN] Login failed:', errorMsg)
        
        if (errorMsg.includes('Too many')) {
          toast.error('Too many login attempts. Please wait 5 minutes and try again.')
        } else {
          toast.error(errorMsg)
        }
      }
    } finally {
      // Always reset the submission flag
      isSubmitting.current = false
    }
  }

  return (
    <div className="min-h-screen bg-dark flex items-center justify-center px-6 relative overflow-hidden py-20">
      <div className="absolute inset-0 bg-hero-gradient opacity-40" />
      <motion.div
        className="relative z-10 w-full max-w-md"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 bg-secondary/10 border border-secondary/30 flex items-center justify-center rounded-2xl mb-4 shadow-lg shadow-secondary/5">
            <RiShieldUserLine className="text-secondary text-2xl" />
          </div>
          <Link to="/" className="font-display text-2xl text-cream">
            Mixzy<span className="text-secondary">.</span>Console
          </Link>
          <p className="text-slate text-xs mt-1 uppercase tracking-widest">Admin Control Port</p>
        </div>

        <div className="glass-card p-10 relative border border-secondary/20 shadow-2xl">
          {/* Subtle neon indicator */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-[2px] bg-gradient-to-r from-transparent via-secondary to-transparent" />
          
          <h1 className="font-display text-2xl text-cream mb-2 text-center">Secure Administrative Sign In</h1>
          <p className="text-slate text-xs text-center mb-8">Only authorized personnel beyond this point</p>
          
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="block text-xs tracking-[0.15em] uppercase text-slate mb-2">Admin Email</label>
              <input
                {...register('email')}
                type="email"
                placeholder="admin@mixzy.dev"
                disabled={loading}
                className="w-full bg-white/[0.03] border border-glass-border text-cream px-4 py-3 text-sm focus:border-secondary outline-none transition-colors placeholder:text-slate/20 rounded-lg"
              />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <label className="block text-xs tracking-[0.15em] uppercase text-slate mb-2">Security Password</label>
              <div className="relative">
                <input
                  {...register('password')}
                  id="admin-password"
                  type={showPass ? 'text' : 'password'}
                  placeholder="••••••••"
                  disabled={loading}
                  autoComplete="current-password"
                  className="w-full bg-white/[0.03] border border-glass-border text-cream pl-4 pr-11 py-3 text-sm focus:border-secondary outline-none transition-colors placeholder:text-slate/20 rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  disabled={loading}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate hover:text-cream transition-colors p-1 touch-manipulation"
                  aria-label={showPass ? 'Hide password' : 'Show password'}
                  aria-pressed={showPass}
                  aria-controls="admin-password"
                >
                  {showPass ? <RiEyeOffLine size={18} aria-hidden="true" /> : <RiEyeLine size={18} aria-hidden="true" />}
                </button>
              </div>
              {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full justify-center disabled:opacity-60 flex items-center gap-2 mt-4 bg-secondary text-dark hover:bg-secondary-light border-secondary"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-dark" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <>
                  <RiLockLine size={16} />
                  <span>Authenticate Access</span>
                </>
              )}
            </button>
          </form>
          
          <div className="mt-8 text-center">
            <Link to="/" className="text-slate text-xs hover:text-secondary transition-colors">
              ← Return to public site
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
