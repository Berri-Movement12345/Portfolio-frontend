import { useEffect, useRef } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { useDispatch, useSelector } from 'react-redux'
import toast from 'react-hot-toast'
import { login } from '@/store/slices/authSlice'
import PasswordInput from '@/components/ui/PasswordInput'

const schema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'At least 6 characters'),
})

export default function Login() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const { loading, isAuthenticated, user } = useSelector((s) => s.auth)
  const isSubmitting = useRef(false) // Prevent double submissions

  const defaultEmail = location.state?.email || ''
  // Where to go after login — defaults to booking flow
  const from = location.state?.from || '/contact?book=true'

  const { register, handleSubmit, setValue, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { email: defaultEmail },
  })

  // Pre-fill email if passed via navigation state
  useEffect(() => {
    if (defaultEmail) setValue('email', defaultEmail)
  }, [defaultEmail, setValue])

  // Auto-redirect based on user role
  useEffect(() => {
    if (isAuthenticated && user) {
      if (user.role === 'admin') {
        console.log('[LOGIN] Admin user detected, redirecting to admin dashboard...')
        navigate('/admin', { replace: true })
      } else {
        console.log('[LOGIN] Regular user logged in, redirecting to booking...')
        navigate(from, { replace: true })
      }
    }
  }, [isAuthenticated, user, navigate, from])

  const onSubmit = async (data) => {
    // Prevent multiple submissions with ref guard
    if (loading || isSubmitting.current) {
      console.log('[LOGIN] Submission blocked - already in progress')
      return
    }
    
    isSubmitting.current = true
    toast.dismiss()
    
    try {
      console.log('[LOGIN] Submitting login request...')
      const result = await dispatch(login(data))
      
      if (login.fulfilled.match(result)) {
        console.log('[LOGIN] Login successful, redirecting...')
        toast.success('Welcome back! Opening booking form...')
        // Navigate to Contact page with ?book=true — this auto-opens the BookingModal
        navigate(from, { replace: true })
      } else {
        const errorMsg = result.payload || 'Invalid credentials. Please try again.'
        console.log('[LOGIN] Login failed:', errorMsg)
        
        // Provide more specific error messages
        if (errorMsg.includes('Too many')) {
          toast.error('Too many login attempts. Please wait 5 minutes and try again.')
        } else if (errorMsg.includes('Invalid credentials')) {
          toast.error('Incorrect email or password. Please try again.')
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
    <div className="min-h-screen bg-dark flex items-center justify-center px-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-hero-gradient opacity-50" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary to-transparent" />

      <motion.div
        className="relative z-10 w-full max-w-md"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Logo */}
        <Link to="/" className="block font-display text-2xl text-cream text-center mb-10">
          Mixzy<span className="text-secondary">.</span>
        </Link>

        <div className="glass-card p-10">
          <h1 className="font-display text-3xl text-cream mb-2">Welcome back</h1>
          <p className="text-slate text-sm mb-8">Sign in to your account</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="block text-xs tracking-[0.15em] uppercase text-slate mb-2">Email</label>
              <input
                {...register('email')}
                type="email"
                placeholder="you@example.com"
                className="w-full bg-white/[0.04] border border-glass-border text-cream px-4 py-3 text-sm focus:border-primary outline-none transition-colors placeholder:text-slate/40"
              />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="login-password" className="text-xs tracking-[0.15em] uppercase text-slate">Password</label>
                <Link to="/auth/forgot-password" className="text-xs text-secondary hover:underline">Forgot?</Link>
              </div>
              <PasswordInput
                register={register}
                name="password"
                id="login-password"
                error={errors.password?.message}
                disabled={loading}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full justify-center mt-2 disabled:opacity-60 flex items-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-cream" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Signing In...</span>
                </>
              ) : (
                <span>Sign In</span>
              )}
            </button>
          </form>

          <p className="text-slate text-sm text-center mt-6">
            Don't have an account?{' '}
            <Link to="/auth/register" className="text-secondary hover:underline">Create one</Link>
          </p>
        </div>
      </motion.div>
    </div>
  )
}
