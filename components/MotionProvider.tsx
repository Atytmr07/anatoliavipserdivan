'use client'

import { MotionConfig } from 'framer-motion'
import type { ReactNode } from 'react'

/**
 * Kullanıcının "hareketi azalt" sistem tercihini tüm Framer Motion
 * animasyonlarına uygular — dönüşümler kapanır, yalnızca opaklık kalır.
 */
export default function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
