import { MessageCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { BRAND } from '../data/gymData'

export default function WhatsAppButton() {
  const url = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    BRAND.whatsappMessage
  )}`

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Chat with IronVault Fitness on WhatsApp"
      className="fixed right-5 bottom-5 z-40 flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3.5 text-sm font-bold text-[#080909] shadow-[0_12px_32px_rgba(37,211,102,0.4)] transition-shadow hover:shadow-[0_14px_40px_rgba(37,211,102,0.6)] sm:right-7 sm:bottom-7 sm:px-5"
    >
      <MessageCircle className="h-5 w-5 fill-current" />
      <span className="hidden font-heading text-xs font-bold tracking-[0.12em] uppercase sm:inline">
        WhatsApp
      </span>
    </motion.a>
  )
}
