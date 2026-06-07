import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { useDispatch, useSelector } from 'react-redux'
import toast from 'react-hot-toast'
import { useState } from 'react'
import { register as registerUser } from '@/store/slices/authSlice'
import api from '@/utils/api'

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8, 'At least 8 characters'),
  confirmPassword: z.string(),
}).refine((d) => d.password === d.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
})

function Field({ label, error, children }) {
  return (
    <div>
      <label className="block text-xs tracking-[0.15em] uppercase text-slate mb-2">{label}</label>
      {children}
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  )
}

export function Register() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading } = useSelector((s) => s.auth)
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) })

  const inputCls = "w-full bg-white/[0.04] border border-glass-border text-cream px-4 py-3 text-sm focus:border-primary outline-none transition-colors placeholder:text-slate/40"

  const onSubmit = async (data) => {
    if (loading) return
    toast.dismiss()
    const result = await dispatch(registerUser(data))
    if (registerUser.fulfilled.match(result)) {
      toast.success('Account created! Opening booking form...')
      // Redirect to contact page with booking parameter to auto-open booking modal
      navigate('/contact?book=true', { replace: true })
    } else {
      const errMsg = result.payload || 'Registration failed'
      if (errMsg.includes('already registered')) {
        toast.error('Email already registered! Redirecting to login page...')
        setTimeout(() => {
          navigate('/auth/login', { state: { email: data.email } })
        }, 1500)
      } else {
        toast.error(errMsg)
      }
    }
  }

  return (
    <div className="min-h-screen bg-dark flex items-center justify-center px-6 relative overflow-hidden py-20">
      <div className="absolute inset-0 bg-hero-gradient opacity-50" />
      <motion.div
        className="relative z-10 w-full max-w-md"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Link to="/" className="block font-display text-2xl text-cream text-center mb-10">
          Mixzy<span className="text-secondary">.</span>
        </Link>
        <div className="glass-card p-10">
          <h1 className="font-display text-3xl text-cream mb-2">Create an account</h1>
          <p className="text-slate text-sm mb-8">Join to access exclusive resources</p>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <Field label="Full Name" error={errors.name?.message}>
              <input {...register('name')} placeholder="John Doe" className={inputCls} disabled={loading} />
            </Field>
            <Field label="Email" error={errors.email?.message}>
              <input {...register('email')} type="email" placeholder="you@example.com" className={inputCls} disabled={loading} />
            </Field>
            <Field label="Password" error={errors.password?.message}>
              <input {...register('password')} type="password" placeholder="Min. 8 characters" className={inputCls} disabled={loading} />
            </Field>
            <Field label="Confirm Password" error={errors.confirmPassword?.message}>
              <input {...register('confirmPassword')} type="password" placeholder="••••••••" className={inputCls} disabled={loading} />
            </Field>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full justify-center disabled:opacity-60 flex items-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-cream" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Creating Account...</span>
                </>
              ) : (
                <span>Create Account</span>
              )}
            </button>
          </form>
          <p className="text-slate text-sm text-center mt-6">
            Already have an account?{' '}
            <Link to="/auth/login" className="text-secondary hover:underline">Sign in</Link>
          </p>
        </div>
      </motion.div>
    </div>
  )
}

const forgotSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
})

export function ForgotPassword() {
  const [submitting, setSubmitting] = useState(false)
  const [sent, setSent] = useState(false)
  const [sentEmail, setSentEmail] = useState('')

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(forgotSchema),
  })

  const inputCls =
    'w-full bg-white/[0.04] border border-glass-border text-cream px-4 py-3 text-sm focus:border-primary outline-none transition-colors placeholder:text-slate/40'

  const onSubmit = async ({ email }) => {
    if (submitting) return

    setSubmitting(true)
    toast.dismiss()

    try {
      const { data } = await api.post('/auth/forgot-password', { email })
      if (data?.success) {
        setSentEmail(email)
        setSent(true)
        toast.success(data.message || 'Reset link sent to your email.')
      }
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to send reset link. Please try again.'
      toast.error(message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-dark flex items-center justify-center px-6 relative overflow-hidden py-20">
      <div className="absolute inset-0 bg-hero-gradient opacity-50" />
      <motion.div
        className="relative z-10 w-full max-w-md"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Link to="/" className="block font-display text-2xl text-cream text-center mb-10">
          Mixzy<span className="text-secondary">.</span>
        </Link>
        <div className="glass-card p-10">
          <h1 className="font-display text-3xl text-cream mb-2">Reset password</h1>

          {sent ? (
            <div className="text-center py-4">
              <p className="text-cream text-sm mb-2">Check your inbox</p>
              <p className="text-slate text-sm mb-6">
                If an account exists for <span className="text-secondary font-mono">{sentEmail}</span>, we sent a password reset link. The link expires in 15 minutes.
              </p>
              <Link to="/auth/login" className="btn-primary inline-flex justify-center">
                Back to sign in
              </Link>
            </div>
          ) : (
            <>
              <p className="text-slate text-sm mb-8">Enter your email and we&apos;ll send you a reset link.</p>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                <div>
                  <label htmlFor="forgot-email" className="block text-xs tracking-[0.15em] uppercase text-slate mb-2">
                    Email
                  </label>
                  <input
                    {...register('email')}
                    id="forgot-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    disabled={submitting}
                    className={inputCls}
                  />
                  {errors.email && (
                    <p className="text-red-400 text-xs mt-1" role="alert">{errors.email.message}</p>
                  )}
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary w-full justify-center disabled:opacity-60 flex items-center gap-2"
                >
                  {submitting ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-cream" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      <span>Sending…</span>
                    </>
                  ) : (
                    <span>Send reset link</span>
                  )}
                </button>
              </form>
            </>
          )}

          {!sent && (
            <p className="text-slate text-sm text-center mt-6">
              Remember it?{' '}
              <Link to="/auth/login" className="text-secondary hover:underline">Sign in</Link>
            </p>
          )}
        </div>
      </motion.div>
    </div>
  )
}

export default Register
