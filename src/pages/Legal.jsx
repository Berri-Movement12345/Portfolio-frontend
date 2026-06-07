import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { RiShieldCheckLine, RiArrowLeftLine } from 'react-icons/ri'
import PageWrapper from '@/components/layout/PageWrapper'

const sections = [
  {
    title: 'Your Privacy Matters',
    body: 'At MIXZY, your privacy is very important to me. I do not collect, store, or share personal data without your explicit consent.',
  },
  {
    title: 'Information You Provide',
    body: 'When you contact me via forms or email, I only use the information you provide—such as your name and email—to respond to you. This data is used solely for communication purposes.',
  },
  {
    title: 'No Tracking or Analytics',
    body: 'I do not track your browsing, nor do I use third-party analytics tools. Your visit to this site is your own, and no behavioural data is collected or stored.',
  },
  {
    title: 'Data Confidentiality',
    body: 'All data is kept strictly confidential and is not shared with any external parties, affiliates, or third-party services under any circumstances.',
  },
  {
    title: 'Your Rights & Data Deletion',
    body: 'If you have any concerns or wish to request deletion of any information you may have shared with me, you can contact me directly and I will action your request promptly.',
  },
  {
    title: 'Children\'s Privacy',
    body: 'I do not knowingly collect data from children under the age of 13. If you believe a child has submitted personal information, please contact me immediately so I can remove it.',
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function Legal() {
  return (
    <PageWrapper>
      <div className="relative min-h-[40vh] flex items-end section-padding pt-40 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-deep/40 via-transparent to-transparent" />
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        <div className="absolute top-20 right-20 w-72 h-72 rounded-full bg-primary/20 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl">
          <motion.div
            className="section-label"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Legal
          </motion.div>
          <motion.div
            className="flex items-center gap-4 mt-3"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
          >
            <RiShieldCheckLine className="text-secondary text-4xl flex-shrink-0" />
            <h1 className="font-display text-section font-light text-cream leading-tight">
              Privacy <em className="italic text-secondary">Policy</em>
            </h1>
          </motion.div>
          <motion.p
            className="text-slate mt-4 max-w-lg leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.28 }}
          >
            How MIXZY handles your information — written plainly, with nothing to hide.
          </motion.p>
        </div>
      </div>

      <section className="section-padding">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="glass-card px-6 py-4 mb-14 flex items-center gap-3 border-l-2 border-secondary"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
          >
            <span className="text-secondary text-xs tracking-widest uppercase font-mono">Effective Date</span>
            <span className="w-px h-4 bg-glass-border" />
            <span className="text-slate text-sm">June 2026 · Last updated June 2026</span>
          </motion.div>

          <motion.p
            className="text-body-text leading-relaxed mb-14 text-base border-l border-secondary/30 pl-6 italic"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            This Privacy Policy explains what information MIXZY collects, how it is used, and your
            rights regarding that information. It applies to all visitors and users of this portfolio
            site.
          </motion.p>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {sections.map((section, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="glass-card p-8 group hover:border-secondary/30 transition-colors duration-300"
              >
                <div className="font-display text-5xl text-secondary/10 font-light leading-none mb-4 group-hover:text-secondary/20 transition-colors duration-300">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <h2 className="font-display text-xl text-cream mb-3 font-light">
                  {section.title}
                </h2>
                <div className="w-8 h-px bg-gradient-to-r from-secondary to-transparent mb-4" />
                <p className="text-slate text-sm leading-relaxed">{section.body}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="mt-16 glass-card p-10 text-center relative overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent pointer-events-none" />
            <div className="relative z-10">
              <RiShieldCheckLine className="text-secondary text-3xl mx-auto mb-4 opacity-60" />
              <h3 className="font-display text-2xl text-cream font-light mb-3">
                Questions or Concerns?
              </h3>
              <p className="text-slate text-sm max-w-md mx-auto mb-8 leading-relaxed">
                If you have any questions about this policy or would like to request deletion of
                your data, don&apos;t hesitate to reach out directly.
              </p>
              <Link to="/contact" className="btn-primary inline-flex" data-cursor>
                <span>Get in Touch</span>
              </Link>
            </div>
          </motion.div>

          <motion.div
            className="mt-12 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.85 }}
          >
            <Link
              to="/"
              className="flex items-center gap-2 text-slate text-xs tracking-[0.15em] uppercase hover:text-secondary transition-colors duration-300 group"
              data-cursor
            >
              <RiArrowLeftLine className="group-hover:-translate-x-1 transition-transform duration-300" />
              Back to Home
            </Link>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  )
}
