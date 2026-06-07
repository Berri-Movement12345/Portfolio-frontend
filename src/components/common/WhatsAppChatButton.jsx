import { motion } from 'framer-motion'
import { RiWhatsappLine } from 'react-icons/ri'
import { developerInfo } from '@/data'

const CHAT_MESSAGE = 'Hello Mixzy, I visited your portfolio and would like to chat with you.'
const whatsappUrl = `https://wa.me/${developerInfo.whatsappNumber}?text=${encodeURIComponent(CHAT_MESSAGE)}`

export default function WhatsAppChatButton() {
  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Click to Chat on WhatsApp"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-[880] group flex items-center gap-2.5 sm:gap-3 pl-3 pr-4 sm:pl-4 sm:pr-5 py-3 sm:py-3.5 rounded-full border border-glass-border bg-primary-deep/90 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.45)] overflow-hidden max-w-[calc(100vw-2.5rem)]"
      initial={{ opacity: 0, y: 24, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay: 1.2, ease: 'easeOut' }}
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      data-cursor
    >
      <span
        className="absolute inset-0 bg-gradient-to-r from-primary via-primary-light/80 to-secondary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        aria-hidden
      />
      <span
        className="absolute -inset-1 rounded-full bg-secondary/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        aria-hidden
      />
      <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366]/15 border border-[#25D366]/35 text-[#25D366] group-hover:bg-[#25D366]/25 transition-colors duration-300">
        <RiWhatsappLine size={22} />
      </span>
      <span className="relative flex flex-col items-start leading-tight pr-1">
        <span className="text-[0.65rem] tracking-[0.2em] uppercase text-secondary font-mono">
          WhatsApp
        </span>
        <span className="text-cream text-sm font-medium tracking-wide group-hover:text-secondary transition-colors duration-300">
          Click to Chat
        </span>
      </span>
    </motion.a>
  )
}
