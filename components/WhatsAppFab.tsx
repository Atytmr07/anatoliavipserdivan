'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { SITE } from '@/lib/site'
import { goldSpring, LUXE_EASE } from '@/lib/motion'

/**
 * Mobilde sağ altta sabit duran altın WhatsApp butonu.
 * Hero'dan biraz kaydırıldıktan sonra belirir, masaüstünde gizlidir.
 */
export default function WhatsAppFab() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible ? (
        <motion.a
          key="whatsapp-fab"
          href={SITE.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp üzerinden randevu al"
          initial={{ opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 12 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ ...goldSpring, duration: 0.4, ease: LUXE_EASE }}
          className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[linear-gradient(135deg,#E8C86B_0%,#C29539_50%,#9A7628_100%)] text-canvas shadow-gold-lg lg:hidden"
        >
          <MessageCircle className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
        </motion.a>
      ) : null}
    </AnimatePresence>
  )
}
