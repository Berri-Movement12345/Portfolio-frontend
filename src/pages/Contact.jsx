import { useState, useRef, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion, AnimatePresence } from 'framer-motion'
import toast from 'react-hot-toast'
import { useSelector } from 'react-redux'
import { useSearchParams, useNavigate } from 'react-router-dom'
import {
  RiMailLine, RiMapPinLine, RiTimeLine, RiArrowDownSLine,
  RiCalendarLine, RiCloseLine, RiUploadLine,
  RiCheckLine, RiLockLine,
} from 'react-icons/ri'
import PageWrapper from '@/components/layout/PageWrapper'
import SectionHero from '@/components/ui/SectionHero'
import { developerInfo, faqs } from '@/data'
import api from '@/utils/api'

// ─── Validation Schemas ───────────────────────────────
const contactSchema = z.object({
  firstName: z.string().min(2, 'Required'),
  lastName: z.string().min(2, 'Required'),
  email: z.string().email('Invalid email'),
  subject: z.string().min(3, 'Required'),
  message: z.string().min(20, 'At least 20 characters'),
})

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

// ─── FAQ Item ─────────────────────────────────────────
function FAQItem({ faq }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-glass-border">
      <button
        className="w-full flex items-center justify-between py-5 text-left group"
        onClick={() => setOpen(!open)}
        data-cursor
      >
        <span className="text-cream text-sm pr-6 group-hover:text-secondary transition-colors">{faq.q}</span>
        <RiArrowDownSLine
          className={`text-secondary flex-shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          size={18}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <p className="text-slate text-sm leading-relaxed pb-5">{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// ─── Booking Modal ────────────────────────────────────
function BookingModal({ onClose }) {
  const { user } = useSelector((s) => s.auth)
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
      formData.append('email', data.email)
      formData.append('userEmail', data.email)
      formData.append('projectDescription', data.projectDescription)
      formData.append('budget', data.budget)
      formData.append('deadline', data.deadline)
      formData.append('additionalNotes', data.additionalNotes || '')
      if (logoFile) formData.append('logo', logoFile)

      await api.post('/booking', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`,
        },
      })
      setSubmitted(true)
      toast.success('Booking successfully sent via Email & Saved!')
    } catch {
      toast.error('Failed to send booking. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const websiteTypes = [
    'E-commerce / Online Store',
    'Portfolio / Personal Brand',
    'Business / Corporate',
    'Blog / Content Platform',
    'SaaS / Web Application',
    'Landing Page',
    'Other',
  ]

  return (
    <div className="fixed inset-0 z-[900] flex items-center justify-center px-4 py-6 overflow-y-auto" role="dialog" aria-modal="true">
      <motion.div
        className="absolute inset-0 bg-black/75 backdrop-blur-md"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={submitted ? onClose : undefined}
      />
      <motion.div
        className="relative z-10 w-full max-w-2xl glass-card border border-glass-border rounded-2xl overflow-hidden my-auto"
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 20 }}
        transition={{ duration: 0.3 }}
      >
        {/* Header */}
        <div className="px-8 py-5 border-b border-glass-border flex items-center justify-between bg-primary/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-secondary/10 border border-secondary/20 flex items-center justify-center rounded-lg">
              <RiCalendarLine className="text-secondary" size={16} />
            </div>
            <div>
              <h3 className="font-display text-lg text-cream">Book a Meeting</h3>
              <p className="text-slate text-xs">Fill out your project requirements</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate hover:text-cream transition-colors" data-cursor>
            <RiCloseLine size={20} />
          </button>
        </div>

        {submitted ? (
          /* Success State */
          <div className="px-8 py-12 text-center">
            <div className="w-16 h-16 bg-green-400/10 border border-green-400/30 rounded-full flex items-center justify-center mx-auto mb-6">
              <RiCheckLine className="text-green-400" size={28} />
            </div>
            <h4 className="font-display text-2xl text-cream mb-3">Booking Request Sent!</h4>
            <p className="text-slate text-sm leading-relaxed mb-8">
              Your meeting request has been received. I've sent all booking details directly to my email and saved them in the MongoDB database.
            </p>
            <button onClick={onClose} className="btn-primary inline-flex" data-cursor>
              <span>Close</span>
            </button>
          </div>
        ) : (
          /* Form */
          <form onSubmit={handleSubmit(onSubmit)} className="px-8 py-6 space-y-4 max-h-[75vh] overflow-y-auto scrollbar-thin scrollbar-track-dark scrollbar-thumb-glass-border">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Name */}
              <div>
                <label className="block text-xs tracking-[0.12em] uppercase text-slate mb-1">
                  Full Name <span className="text-red-400">*</span>
                </label>
                <input
                  {...register('name')}
                  placeholder="Godswill Maurice"
                  className="w-full bg-white/[0.04] border border-glass-border text-cream px-4 py-2.5 text-sm focus:border-primary outline-none transition-colors placeholder:text-slate/30 rounded-lg"
                />
                {errors.name && <p className="text-red-400 text-xs mt-0.5">{errors.name.message}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs tracking-[0.12em] uppercase text-slate mb-1">
                  Email Address <span className="text-red-400">*</span>
                </label>
                <input
                  {...register('email')}
                  type="email"
                  placeholder="you@example.com"
                  className="w-full bg-white/[0.04] border border-glass-border text-cream px-4 py-2.5 text-sm focus:border-primary outline-none transition-colors placeholder:text-slate/30 rounded-lg"
                />
                {errors.email && <p className="text-red-400 text-xs mt-0.5">{errors.email.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Phone Number */}
              <div>
                <label className="block text-xs tracking-[0.12em] uppercase text-slate mb-1">
                  Phone Number <span className="text-red-400">*</span>
                </label>
                <input
                  {...register('phoneNumber')}
                  placeholder="+234..."
                  className="w-full bg-white/[0.04] border border-glass-border text-cream px-4 py-2.5 text-sm focus:border-primary outline-none transition-colors placeholder:text-slate/30 rounded-lg"
                />
                {errors.phoneNumber && <p className="text-red-400 text-xs mt-0.5">{errors.phoneNumber.message}</p>}
              </div>

              {/* Company Name */}
              <div>
                <label className="block text-xs tracking-[0.12em] uppercase text-slate mb-1">
                  Company Name <span className="text-slate/40">(optional)</span>
                </label>
                <input
                  {...register('companyName')}
                  placeholder="Acme Corp"
                  className="w-full bg-white/[0.04] border border-glass-border text-cream px-4 py-2.5 text-sm focus:border-primary outline-none transition-colors placeholder:text-slate/30 rounded-lg"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Website Name */}
              <div>
                <label className="block text-xs tracking-[0.12em] uppercase text-slate mb-1">
                  Website / Project Name <span className="text-red-400">*</span>
                </label>
                <input
                  {...register('projectName')}
                  placeholder="My Creative Portfolio"
                  className="w-full bg-white/[0.04] border border-glass-border text-cream px-4 py-2.5 text-sm focus:border-primary outline-none transition-colors placeholder:text-slate/30 rounded-lg"
                />
                {errors.projectName && <p className="text-red-400 text-xs mt-0.5">{errors.projectName.message}</p>}
              </div>

              {/* Address */}
              <div>
                <label className="block text-xs tracking-[0.12em] uppercase text-slate mb-1">
                  Company Address <span className="text-red-400">*</span>
                </label>
                <input
                  {...register('address')}
                  placeholder="193 Oremeje Street, Meiran, Lagos"
                  className="w-full bg-white/[0.04] border border-glass-border text-cream px-4 py-2.5 text-sm focus:border-primary outline-none transition-colors placeholder:text-slate/30 rounded-lg"
                />
                {errors.address && <p className="text-red-400 text-xs mt-0.5">{errors.address.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Website Type */}
              <div>
                <label className="block text-xs tracking-[0.12em] uppercase text-slate mb-1">
                  Type of Website Wanted <span className="text-red-400">*</span>
                </label>
                <select
                  {...register('websiteType')}
                  className="w-full bg-white/[0.04] border border-glass-border text-cream px-4 py-2.5 text-sm focus:border-primary outline-none transition-colors rounded-lg appearance-none"
                  defaultValue=""
                >
                  <option value="" disabled className="bg-dark">Select website type...</option>
                  {websiteTypes.map((t) => (
                    <option key={t} value={t} className="bg-dark">{t}</option>
                  ))}
                </select>
                {errors.websiteType && <p className="text-red-400 text-xs mt-0.5">{errors.websiteType.message}</p>}
              </div>

              {/* Deadline */}
              <div>
                <label className="block text-xs tracking-[0.12em] uppercase text-slate mb-1">
                  Target Deadline / Date <span className="text-red-400">*</span>
                </label>
                <input
                  {...register('deadline')}
                  placeholder="e.g. 4-6 Weeks"
                  className="w-full bg-white/[0.04] border border-glass-border text-cream px-4 py-2.5 text-sm focus:border-primary outline-none transition-colors placeholder:text-slate/30 rounded-lg"
                />
                {errors.deadline && <p className="text-red-400 text-xs mt-0.5">{errors.deadline.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {/* Budget */}
              <div>
                <label className="block text-xs tracking-[0.12em] uppercase text-slate mb-1">
                  Project Budget <span className="text-red-400">*</span>
                </label>
                <input
                  {...register('budget')}
                  placeholder="e.g. $2,000 - $5,000"
                  className="w-full bg-white/[0.04] border border-glass-border text-cream px-4 py-2.5 text-sm focus:border-primary outline-none transition-colors placeholder:text-slate/30 rounded-lg"
                />
                {errors.budget && <p className="text-red-400 text-xs mt-0.5">{errors.budget.message}</p>}
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs tracking-[0.12em] uppercase text-slate mb-1">
                Project Description <span className="text-red-400">*</span>
              </label>
              <textarea
                {...register('projectDescription')}
                rows="3"
                placeholder="Describe your design choices, website goals, desired features..."
                className="w-full bg-white/[0.04] border border-glass-border text-cream px-4 py-2.5 text-sm focus:border-primary outline-none transition-colors placeholder:text-slate/30 rounded-lg resize-none"
              />
              {errors.projectDescription && <p className="text-red-400 text-xs mt-0.5">{errors.projectDescription.message}</p>}
            </div>

            {/* Logo */}
            <div>
              <label className="block text-xs tracking-[0.12em] uppercase text-slate mb-1">
                Logo Upload / Image Upload <span className="text-slate/40">(optional — PNG, JPG, max 5MB)</span>
              </label>
              <div
                onClick={() => fileInputRef.current?.click()}
                className={`relative border-2 border-dashed rounded-lg p-3 flex items-center gap-4 cursor-pointer transition-all duration-300 ${
                  logoPreview
                    ? 'border-secondary/40 bg-secondary/5'
                    : 'border-glass-border hover:border-secondary/40 hover:bg-white/[0.02]'
                }`}
                data-cursor
              >
                {logoPreview ? (
                  <>
                    <img src={logoPreview} alt="Logo preview" loading="lazy" className="w-10 h-10 object-contain rounded" />
                    <div className="flex-1 min-w-0">
                      <p className="text-cream text-xs truncate">{logoFile?.name}</p>
                      <p className="text-slate text-[10px]">{(logoFile?.size / 1024).toFixed(1)} KB</p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); setLogoFile(null); setLogoPreview(null) }}
                      className="text-slate hover:text-red-400 transition-colors ml-2 flex-shrink-0"
                    >
                      <RiCloseLine size={16} />
                    </button>
                  </>
                ) : (
                  <>
                    <div className="w-8 h-8 border border-glass-border flex items-center justify-center rounded-lg flex-shrink-0">
                      <RiUploadLine className="text-slate" size={14} />
                    </div>
                    <div>
                      <p className="text-cream text-xs">Click to upload brand logo</p>
                      <p className="text-slate text-[10px]">PNG, JPG, SVG or WEBP up to 5MB</p>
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
              <label className="block text-xs tracking-[0.12em] uppercase text-slate mb-1">
                Additional Notes <span className="text-slate/40">(optional)</span>
              </label>
              <textarea
                {...register('additionalNotes')}
                rows="2"
                placeholder="Include any specific preferences or extra detail..."
                className="w-full bg-white/[0.04] border border-glass-border text-cream px-4 py-2.5 text-sm focus:border-primary outline-none transition-colors placeholder:text-slate/30 rounded-lg resize-none"
              />
            </div>

            {/* SEND TO EMAIL Button */}
            <button
              type="submit"
              disabled={submitting}
              className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed rounded-lg py-3 mt-2 font-display text-sm tracking-[0.1em] uppercase"
              data-cursor
            >
              <RiMailLine size={16} />
              <span>{submitting ? 'Sending Request...' : 'SEND TO EMAIL'}</span>
            </button>
          </form>
        )}
      </motion.div>
    </div>
  )
}

// ─── Main Contact Page ────────────────────────────────
export default function Contact() {
  const { isAuthenticated } = useSelector((s) => s.auth)
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)
  const [sent, setSent] = useState(false)
  const [showBookingModal, setShowBookingModal] = useState(false)
  const [searchParams, setSearchParams] = useSearchParams()

  useEffect(() => {
    if (searchParams.get('book') === 'true') {
      if (isAuthenticated) {
        // User is logged in — open booking modal directly
        setShowBookingModal(true)
      } else {
        // User not logged in — redirect to login page with return URL
        navigate('/auth/login', { 
          state: { from: '/contact?book=true' },
          replace: true 
        })
        return
      }
      // Clean up the URL search parameter gracefully
      const newParams = new URLSearchParams(searchParams)
      newParams.delete('book')
      setSearchParams(newParams, { replace: true })
    }
  }, [searchParams, isAuthenticated, setSearchParams, navigate])

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data) => {
    setSubmitting(true)
    try {
      await api.post('/contact', data)
      setSent(true)
      toast.success("Message sent! I'll respond within 24 hours.")
      reset()
    } catch {
      toast.error('Failed to send. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleBookMeeting = () => {
    if (isAuthenticated) {
      // Already logged in — open booking form directly
      setShowBookingModal(true)
    } else {
      // Not logged in — redirect to login page with return URL
      navigate('/auth/login', { 
        state: { from: '/contact?book=true' } 
      })
    }
  }

  const contactMethods = [
    {
      icon: <RiMailLine size={18} />,
      label: 'Email',
      value: developerInfo.email,
      href: `mailto:${developerInfo.email}`,
    },
    {
      icon: <RiMapPinLine size={18} />,
      label: 'Location',
      value: developerInfo.location,
    },
    {
      icon: <RiTimeLine size={18} />,
      label: 'Availability',
      value: developerInfo.availability,
    },
  ]

  return (
    <PageWrapper>
      {/* Booking Modal */}
      <AnimatePresence>
        {showBookingModal && (
          <BookingModal onClose={() => setShowBookingModal(false)} />
        )}
      </AnimatePresence>

      <SectionHero
        label="Get In Touch"
        title={`Let's build something <em class="italic text-secondary">remarkable</em>`}
        subtitle="Have a project in mind? I'd love to hear about it. Typically respond within 24 hours."
      />

      <section className="section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* Left — Info + Book */}
          <div>
            <div className="inline-flex items-center gap-2 border border-green-400/30 bg-green-400/5 px-4 py-2 text-xs text-green-400 mb-8 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse-dot" />
              Currently available for new projects
            </div>

            <div className="space-y-4 mb-10">
              {contactMethods.map((m) => (
                <div
                  key={m.label}
                  className="glass-card p-5 flex items-start gap-4 hover:border-primary/50 transition-all duration-300 rounded-xl"
                >
                  <div className="w-10 h-10 border border-primary/30 bg-primary/10 flex items-center justify-center text-secondary flex-shrink-0 rounded-lg">
                    {m.icon}
                  </div>
                  <div>
                    <div className="text-cream text-sm font-medium mb-0.5">{m.label}</div>
                    {m.href ? (
                      <a href={m.href} className="text-slate text-sm hover:text-secondary transition-colors break-all">
                        {m.value}
                      </a>
                    ) : (
                      <div className="text-slate text-sm">{m.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Book a Meeting Card */}
            <div className="glass-card p-6 border border-secondary/20 rounded-xl relative overflow-hidden">
              {/* Decorative glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full blur-2xl pointer-events-none" />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <RiCalendarLine className="text-secondary" size={18} />
                  <h3 className="font-display text-xl text-cream">Prefer a Call?</h3>
                </div>
                <p className="text-slate text-sm mb-2 leading-relaxed">
                  Book a free 30-minute discovery call to discuss your project in detail.
                </p>
                <p className="text-slate/60 text-xs mb-5 flex items-center gap-1.5">
                  <RiLockLine size={11} />
                  Login required to book a meeting
                </p>
                <button
                  onClick={handleBookMeeting}
                  className="btn-ghost inline-flex text-xs items-center gap-2"
                  data-cursor
                >
                  <RiCalendarLine size={14} />
                  Book a Meeting →
                </button>
              </div>
            </div>
          </div>

          {/* Right — Contact Form */}
          <div className="glass-card p-8 reveal rounded-xl">
            <h3 className="font-display text-2xl text-cream mb-8">Send a Message</h3>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs tracking-[0.15em] uppercase text-slate mb-2">First Name</label>
                  <input
                    {...register('firstName')}
                    placeholder="Mixzy"
                    className="w-full bg-white/[0.04] border border-glass-border text-cream px-4 py-3 text-sm focus:border-primary outline-none transition-colors placeholder:text-slate/50 rounded-lg"
                  />
                  {errors.firstName && <p className="text-red-400 text-xs mt-1">{errors.firstName.message}</p>}
                </div>
                <div>
                  <label className="block text-xs tracking-[0.15em] uppercase text-slate mb-2">Last Name</label>
                  <input
                    {...register('lastName')}
                    placeholder="Tech"
                    className="w-full bg-white/[0.04] border border-glass-border text-cream px-4 py-3 text-sm focus:border-primary outline-none transition-colors placeholder:text-slate/50 rounded-lg"
                  />
                  {errors.lastName && <p className="text-red-400 text-xs mt-1">{errors.lastName.message}</p>}
                </div>
              </div>

              <div>
                <label className="block text-xs tracking-[0.15em] uppercase text-slate mb-2">Email</label>
                <input
                  {...register('email')}
                  type="email"
                  placeholder="your@email.com"
                  className="w-full bg-white/[0.04] border border-glass-border text-cream px-4 py-3 text-sm focus:border-primary outline-none transition-colors placeholder:text-slate/50 rounded-lg"
                />
                {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
              </div>

              <div>
                <label className="block text-xs tracking-[0.15em] uppercase text-slate mb-2">Subject</label>
                <input
                  {...register('subject')}
                  placeholder="Project Inquiry"
                  className="w-full bg-white/[0.04] border border-glass-border text-cream px-4 py-3 text-sm focus:border-primary outline-none transition-colors placeholder:text-slate/50 rounded-lg"
                />
                {errors.subject && <p className="text-red-400 text-xs mt-1">{errors.subject.message}</p>}
              </div>

              <div>
                <label className="block text-xs tracking-[0.15em] uppercase text-slate mb-2">Message</label>
                <textarea
                  {...register('message')}
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="w-full bg-white/[0.04] border border-glass-border text-cream px-4 py-3 text-sm focus:border-primary outline-none transition-colors placeholder:text-slate/50 resize-none rounded-lg"
                />
                {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>}
              </div>

              <button
                type="submit"
                disabled={submitting || sent}
                className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed rounded-lg"
                data-cursor
              >
                <span>
                  {sent ? 'Message Sent ✓' : submitting ? 'Sending...' : 'Send Message →'}
                </span>
              </button>
            </form>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-24 max-w-2xl mx-auto reveal">
          <div className="section-label justify-center">Common Questions</div>
          <h2 className="section-title text-center">FAQ</h2>
          <div>
            {faqs.map((faq) => <FAQItem key={faq.id} faq={faq} />)}
          </div>
        </div>
      </section>
    </PageWrapper>
  )
}
