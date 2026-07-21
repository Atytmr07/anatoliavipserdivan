import type { Variants } from 'framer-motion'

export const LUXE_EASE = [0.25, 0.1, 0.25, 1] as const

/** Bölüm sarmalayıcısı — çocuklarını sırayla açar. */
export const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.05,
    },
  },
}

/** Alttan yukarı, yavaş ve lüks giriş. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: LUXE_EASE },
  },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.9, ease: LUXE_EASE } },
}

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.1, ease: LUXE_EASE },
  },
}

/** Görünürlük eşiği — bölümler ekrana girmeden hemen önce tetiklenir. */
export const VIEWPORT = { once: true, margin: '-80px' } as const

export const goldSpring = { type: 'spring', stiffness: 400, damping: 22 } as const
