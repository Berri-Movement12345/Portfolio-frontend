import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import api from '@/utils/api'
import PasswordInput from '@/components/ui/PasswordInput'

const schema = z.object({
  password: z.string().min(6, 'At least 6 characters'),
  confirmPassword: z.string(),
}).refine((d) => d.password === d.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
})

const inputCls =
  'w-full bg-white/[0.04] border border-glass-border text-cream pl-4 pr-11 py-3 text-sm focus:border-primary outline-none transition-colors placeholder:text-slate/40'

export default function ResetPassword() {
  const { token } = useParams()
  const navigate = useNavigate()
  const [verifying, setVerifying] = useState(true)
  const [tokenValid, setTokenValid] = useState(false)
  const [tokenError, setTokenError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
  })

  useEffect(() => {
    const verifyToken = async () => {
      if (!token) {
        setTokenError('Reset link is invalid.')
        setVerifying(false)
        return
      }

      try {
        const { data } = await api.get(`/auth/reset-password/${token}`)
        if (data?.success) {
          setTokenValid(true)
        } else {
          setTokenError(data?.message || 'Invalid or expired reset link.')
        }
      } catch (err) {
        setTokenError(err.response?.data?.message || 'Invalid or expired reset link.')
      } finally {
        setVerifying(false)
      }
    }

    verifyToken()
  }, [token])

  const onSubmit = async ({ password }) => {
    if (!tokenValid || submitting) return

    setSubmitting(true)
    toast.dismiss()

    try {
      const { data } = await api.put(`/auth/reset-password/${token}`, { password })
      if (data?.success) {
        toast.success(data.message || 'Password reset successful!')
        navigate('/auth/login', { replace: true })
      }
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to reset password.'
      if (message.toLowerCase().includes('expired') || message.toLowerCase().includes('invalid')) {
        setTokenValid(false)
        setTokenError(message)
      }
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
          <h1 className="font-display text-3xl text-cream mb-2">Set new password</h1>
          <p className="text-slate text-sm mb-8">Choose a strong password for your account.</p>

          {verifying ? (
            <div className="py-12 flex flex-col items-center gap-3">
              <svg className="animate-spin h-8 w-8 text-secondary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <p className="text-slate text-sm">Verifying reset link…</p>
            </div>
          ) : !tokenValid ? (
            <div className="text-center py-6">
              <p className="text-red-400 text-sm mb-6" role="alert">{tokenError}</p>
              <Link to="/auth/forgot-password" className="btn-primary inline-flex justify-center">
                Request a new link
              </Link>
              <p className="text-slate text-sm mt-6">
                <Link to="/auth/login" className="text-secondary hover:underline">Back to sign in</Link>
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div>
                <label htmlFor="new-password" className="block text-xs tracking-[0.15em] uppercase text-slate mb-2">
                  New password
                </label>
                <PasswordInput
                  register={register}
                  name="password"
                  id="new-password"
                  error={errors.password?.message}
                  placeholder="Min. 6 characters"
                  disabled={submitting}
                  className={inputCls}
                  autoComplete="new-password"
                />
              </div>

              <div>
                <label htmlFor="confirm-password" className="block text-xs tracking-[0.15em] uppercase text-slate mb-2">
                  Confirm password
                </label>
                <PasswordInput
                  register={register}
                  name="confirmPassword"
                  id="confirm-password"
                  error={errors.confirmPassword?.message}
                  placeholder="Repeat password"
                  disabled={submitting}
                  className={inputCls}
                  autoComplete="new-password"
                />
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
                    <span>Updating password…</span>
                  </>
                ) : (
                  <span>Reset password</span>
                )}
              </button>
            </form>
          )}

          {tokenValid && !verifying && (
            <p className="text-slate text-sm text-center mt-6">
              <Link to="/auth/login" className="text-secondary hover:underline">Back to sign in</Link>
            </p>
          )}
        </div>
      </motion.div>
    </div>
  )
}
