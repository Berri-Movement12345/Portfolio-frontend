import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion, AnimatePresence } from 'framer-motion'
import toast from 'react-hot-toast'
import { useSelector } from 'react-redux'
import {
  RiCalendarLine, RiUploadLine, RiCloseLine, RiCheckLine,
  RiPhoneLine, RiMapPinLine, RiBriefcaseLine, RiMoneyDollarCircleLine,
  RiTimeLine, RiUserLine, RiGlobalLine, RiMailLine,
} from 'react-icons/ri'
import PageWrapper from '@/components/layout/PageWrapper'
import SectionHero from '@/components/ui/SectionHero'
import api from '@/utils/api'

// ─── Validation Schema ────────────────────────────────
const bookingSchema = z.object({
  websiteType: z.string().min(2, 'Please specify the type of website'),
  name: z.string().min(2, 'Your name is required'),
  address: z.string().min(5, 'Address is required'),
  companyName: z.string().optional(),
  projectName: z.string().min(2, 'Project/website name is required'),
  phoneNumber: z.string().min(7, 'Phone number must be at least 7 characters'),
  email: z.string().email('Please enter a valid email address'),
  projectDescription: z.string().min(20, 'Please provide a detailed description (at least 20 chars)'),
  budget: z.string().min(2, 'Budget range is required'),
  deadline: z.string().min(2, 'Please specify a target deadline'),
  additionalNotes: z.string().optional(),
})

const websiteTypes = [
  'E-commerce / Online Store',
  'Portfolio / Personal Brand',
  'Business / Corporate',
  'Blog / Content Platform',
  'SaaS / Web Application',
  'Landing Page',
  'Other',
]

export default function BookingPage() {
  const { user } = useSelector((s) => s.auth)
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [logoFile, setLogoFile] = useState(null)
  const [logoPreview, setLogoPreview] = useState(null)
  const fileInputRef = useRef(null)

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      email: user?.email || '',
      name: user?.name || '',
    }
  })

  const handleLogoChange = (e) => {
    const file = e.target.files[0]
    if (!file) return
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Logo must be under 5MB')
      return
    }
    setLogoFile(file)
    setLogoPreview(URL.createObjectURL(file))
  }

  const onSubmit = async (data) => {
    setSubmitting(true)
    try {
      const token = localStorage.getItem('token')
      const formData = new FormData()
      formData.append('websiteType', data.websiteType)
      formData.append('name', data.name)
      formData.append('address', data.address)
      formData.append('companyName', data.companyName || '')
      formData.append('projectName', data.projectName)
      formData.append('phoneNumber', data.phoneNumber)
      formData.append('projectDescription', data.projectDescription)
      formData.append('budget', data.budget)
      formData.append('deadline', data.deadline)
      formData.append('email', data.email)
      formData.append('userEmail', data.email)
      formData.append('additionalNotes', data.additionalNotes || '')
      if (logoFile) formData.append('logo', logoFile)

      await api.post('/booking', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`,
        },
      })
      toast.success('Project booking submitted successfully! Redirecting to dashboard...')
      setTimeout(() => {
        navigate('/admin')
      }, 1000)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit booking. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <PageWrapper>
      <SectionHero
        title="Start Your Project"
        subtitle="Book a consultation session. Share your requirements and let's craft something premium."
      />

      <div className="max-w-4xl mx-auto px-6 pb-24">
        <AnimatePresence mode="wait">
          {submitted ? (
            /* Success Card */
            <motion.div
              key="success"
              className="glass-card p-12 text-center border border-glass-border rounded-2xl max-w-xl mx-auto"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="w-20 h-20 bg-green-500/10 border border-green-500/30 rounded-full flex items-center justify-center mx-auto mb-8">
                <RiCheckLine className="text-green-400" size={36} />
              </div>
              <h2 className="font-display text-3xl text-cream mb-4">Request Logged!</h2>
              <p className="text-slate text-sm leading-relaxed mb-8">
                Thank you for choosing <span className="text-secondary font-medium">Mixzy</span>. Your booking inquiry has been recorded and an email notification has been dispatched to our support inbox. I'll reach out to you within 24 hours.
              </p>
              <button
                onClick={() => navigate('/')}
                className="btn-primary inline-flex justify-center"
              >
                <span>Return to Home</span>
              </button>
            </motion.div>
          ) : (
            /* Main Form */
            <motion.div
              key="form"
              className="glass-card p-8 md:p-12 border border-glass-border rounded-2xl relative overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-primary/10 to-transparent blur-3xl pointer-events-none" />

              <div className="flex items-center gap-4 mb-10 pb-6 border-b border-glass-border">
                <div className="w-12 h-12 bg-secondary/10 border border-secondary/20 flex items-center justify-center rounded-xl">
                  <RiCalendarLine className="text-secondary" size={22} />
                </div>
                <div>
                  <h2 className="font-display text-2xl text-cream">Project Questionnaire</h2>
                  <p className="text-slate text-xs">All fields marked with * are required.</p>
                </div>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div>
                    <label className="block text-xs tracking-[0.15em] uppercase text-slate mb-2">
                      Full Name <span className="text-red-400">*</span>
                    </label>
                    <div className="relative">
                      <RiUserLine className="absolute left-4 top-1/2 -translate-y-1/2 text-slate" size={16} />
                      <input
                        {...register('name')}
                        placeholder="John Doe"
                        className="w-full bg-white/[0.04] border border-glass-border text-cream pl-11 pr-4 py-3.5 text-sm focus:border-secondary outline-none transition-colors placeholder:text-slate/30 rounded-lg"
                      />
                    </div>
                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
                  </div>

                  {/* Company Name */}
                  <div>
                    <label className="block text-xs tracking-[0.15em] uppercase text-slate mb-2">
                      Company Name <span className="text-slate/50">(optional)</span>
                    </label>
                    <div className="relative">
                      <RiBriefcaseLine className="absolute left-4 top-1/2 -translate-y-1/2 text-slate" size={16} />
                      <input
                        {...register('companyName')}
                        placeholder="Acme Corporation"
                        className="w-full bg-white/[0.04] border border-glass-border text-cream pl-11 pr-4 py-3.5 text-sm focus:border-secondary outline-none transition-colors placeholder:text-slate/30 rounded-lg"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Website / Project Name */}
                  <div>
                    <label className="block text-xs tracking-[0.15em] uppercase text-slate mb-2">
                      Website / Project Name <span className="text-red-400">*</span>
                    </label>
                    <div className="relative">
                      <RiGlobalLine className="absolute left-4 top-1/2 -translate-y-1/2 text-slate" size={16} />
                      <input
                        {...register('projectName')}
                        placeholder="My Awesome Website"
                        className="w-full bg-white/[0.04] border border-glass-border text-cream pl-11 pr-4 py-3.5 text-sm focus:border-secondary outline-none transition-colors placeholder:text-slate/30 rounded-lg"
                      />
                    </div>
                    {errors.projectName && <p className="text-red-400 text-xs mt-1">{errors.projectName.message}</p>}
                  </div>

                  {/* Website Type */}
                  <div>
                    <label className="block text-xs tracking-[0.15em] uppercase text-slate mb-2">
                      Type of Website Wanted <span className="text-red-400">*</span>
                    </label>
                    <div className="relative">
                      <select
                        {...register('websiteType')}
                        className="w-full bg-white/[0.04] border border-glass-border text-cream pl-4 pr-10 py-3.5 text-sm focus:border-secondary outline-none transition-colors rounded-lg appearance-none cursor-pointer"
                        defaultValue=""
                      >
                        <option value="" disabled className="bg-dark text-slate/40">Select website type...</option>
                        {websiteTypes.map((t) => (
                          <option key={t} value={t} className="bg-dark text-cream">{t}</option>
                        ))}
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate">
                        ▼
                      </div>
                    </div>
                    {errors.websiteType && <p className="text-red-400 text-xs mt-1">{errors.websiteType.message}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Email */}
                  <div>
                    <label className="block text-xs tracking-[0.15em] uppercase text-slate mb-2">
                      Email Address <span className="text-red-400">*</span>
                    </label>
                    <div className="relative">
                      <RiMailLine className="absolute left-4 top-1/2 -translate-y-1/2 text-slate" size={16} />
                      <input
                        {...register('email')}
                        type="email"
                        placeholder="john@example.com"
                        className="w-full bg-white/[0.04] border border-glass-border text-cream pl-11 pr-4 py-3.5 text-sm focus:border-secondary outline-none transition-colors placeholder:text-slate/30 rounded-lg"
                      />
                    </div>
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label className="block text-xs tracking-[0.15em] uppercase text-slate mb-2">
                      Phone Number <span className="text-red-400">*</span>
                    </label>
                    <div className="relative">
                      <RiPhoneLine className="absolute left-4 top-1/2 -translate-y-1/2 text-slate" size={16} />
                      <input
                        {...register('phoneNumber')}
                        placeholder="+234 812 345 6789"
                        className="w-full bg-white/[0.04] border border-glass-border text-cream pl-11 pr-4 py-3.5 text-sm focus:border-secondary outline-none transition-colors placeholder:text-slate/30 rounded-lg"
                      />
                    </div>
                    {errors.phoneNumber && <p className="text-red-400 text-xs mt-1">{errors.phoneNumber.message}</p>}
                  </div>
                </div>

                {/* Office Address */}
                <div>
                  <label className="block text-xs tracking-[0.15em] uppercase text-slate mb-2">
                    Office / Business Address <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <RiMapPinLine className="absolute left-4 top-1/2 -translate-y-1/2 text-slate" size={16} />
                    <input
                      {...register('address')}
                      placeholder="193 Oremeje Street, Meiran, Lagos"
                      className="w-full bg-white/[0.04] border border-glass-border text-cream pl-11 pr-4 py-3.5 text-sm focus:border-secondary outline-none transition-colors placeholder:text-slate/30 rounded-lg"
                    />
                  </div>
                  {errors.address && <p className="text-red-400 text-xs mt-1">{errors.address.message}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Budget */}
                  <div>
                    <label className="block text-xs tracking-[0.15em] uppercase text-slate mb-2">
                      Project Budget <span className="text-red-400">*</span>
                    </label>
                    <div className="relative">
                      <RiMoneyDollarCircleLine className="absolute left-4 top-1/2 -translate-y-1/2 text-slate" size={16} />
                      <input
                        {...register('budget')}
                        placeholder="e.g., ₦3,000 - ₦5,000"
                        className="w-full bg-white/[0.04] border border-glass-border text-cream pl-11 pr-4 py-3.5 text-sm focus:border-secondary outline-none transition-colors placeholder:text-slate/30 rounded-lg"
                      />
                    </div>
                    {errors.budget && <p className="text-red-400 text-xs mt-1">{errors.budget.message}</p>}
                  </div>

                  {/* Target Deadline */}
                  <div>
                    <label className="block text-xs tracking-[0.15em] uppercase text-slate mb-2">
                      Target Deadline <span className="text-red-400">*</span>
                    </label>
                    <div className="relative">
                      <RiTimeLine className="absolute left-4 top-1/2 -translate-y-1/2 text-slate" size={16} />
                      <input
                        {...register('deadline')}
                        placeholder="e.g., 4-6 Weeks"
                        className="w-full bg-white/[0.04] border border-glass-border text-cream pl-11 pr-4 py-3.5 text-sm focus:border-secondary outline-none transition-colors placeholder:text-slate/30 rounded-lg"
                      />
                    </div>
                    {errors.deadline && <p className="text-red-400 text-xs mt-1">{errors.deadline.message}</p>}
                  </div>
                </div>

                {/* Project Description */}
                <div>
                  <label className="block text-xs tracking-[0.15em] uppercase text-slate mb-2">
                    Project Description <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    {...register('projectDescription')}
                    rows="5"
                    placeholder="Provide a comprehensive summary of your project goals, scope, key requirements, design aesthetics, or any technical integration needs..."
                    className="w-full bg-white/[0.04] border border-glass-border text-cream px-4 py-3.5 text-sm focus:border-secondary outline-none transition-colors placeholder:text-slate/30 rounded-lg resize-none"
                  />
                  {errors.projectDescription && <p className="text-red-400 text-xs mt-1">{errors.projectDescription.message}</p>}
                </div>

                {/* Logo Upload */}
                <div>
                  <label className="block text-xs tracking-[0.15em] uppercase text-slate mb-2">
                    Company Logo <span className="text-slate/50">(optional — PNG, JPG, SVG or WEBP under 5MB)</span>
                  </label>
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className={`relative border border-dashed rounded-lg p-6 flex flex-col sm:flex-row items-center justify-center gap-4 cursor-pointer transition-all duration-300 ${
                      logoPreview
                        ? 'border-secondary/40 bg-secondary/5'
                        : 'border-glass-border hover:border-secondary/40 hover:bg-white/[0.02]'
                    }`}
                    data-cursor
                  >
                    {logoPreview ? (
                      <>
                          <img
                            src={logoPreview}
                            alt="Logo preview"
                            loading="lazy"
                            className="w-16 h-16 object-contain rounded-lg border border-glass-border bg-dark"
                          />
                        <div className="flex-1 text-center sm:text-left min-w-0">
                          <p className="text-cream text-sm truncate font-medium">{logoFile?.name}</p>
                          <p className="text-slate text-xs mt-0.5">{(logoFile?.size / 1024).toFixed(1)} KB</p>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); setLogoFile(null); setLogoPreview(null) }}
                          className="text-slate hover:text-red-400 transition-colors p-2 bg-white/5 hover:bg-white/10 rounded-full flex-shrink-0"
                        >
                          <RiCloseLine size={18} />
                        </button>
                      </>
                    ) : (
                      <>
                        <div className="w-12 h-12 bg-white/[0.02] border border-glass-border flex items-center justify-center rounded-xl flex-shrink-0">
                          <RiUploadLine className="text-slate" size={20} />
                        </div>
                        <div className="text-center sm:text-left">
                          <p className="text-cream text-sm font-medium">Click to upload assets</p>
                          <p className="text-slate text-xs mt-0.5">Supports PNG, JPG, SVG or WEBP up to 5MB</p>
                        </div>
                      </>
                    )}
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleLogoChange}
                    />
                  </div>
                </div>

                {/* Additional Notes */}
                <div>
                  <label className="block text-xs tracking-[0.15em] uppercase text-slate mb-2">
                    Additional Notes <span className="text-slate/50">(optional)</span>
                  </label>
                  <textarea
                    {...register('additionalNotes')}
                    rows="3"
                    placeholder="Include any specific preferences or extra details..."
                    className="w-full bg-white/[0.04] border border-glass-border text-cream px-4 py-3.5 text-sm focus:border-secondary outline-none transition-colors placeholder:text-slate/30 rounded-lg resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary w-full justify-center mt-4 disabled:opacity-60 disabled:cursor-not-allowed rounded-lg py-4 flex items-center gap-2"
                  data-cursor
                >
                  {submitting ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-cream" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>SENDING DETAILS...</span>
                    </>
                  ) : (
                    <>
                      <RiMailLine size={18} />
                      <span>SEND TO EMAIL</span>
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageWrapper>
  )
}
