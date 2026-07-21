'use client'

import { motion } from 'framer-motion'
import FlowerMark from './FlowerMark'
import { fadeUp, staggerContainer, VIEWPORT } from '@/lib/motion'

type SectionHeadingProps = {
  eyebrow: string
  title: string
  /** Başlığın altında yer alan zarif ara cümle. */
  lead?: string
  align?: 'left' | 'center'
  className?: string
}

/** Bölüm başlığı — altın çiçek glifi + eyebrow + Cinzel başlık. */
export default function SectionHeading({
  eyebrow,
  title,
  lead,
  align = 'center',
  className = '',
}: SectionHeadingProps) {
  const centered = align === 'center'

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      className={`flex flex-col ${
        centered ? 'items-center text-center' : 'items-start text-left'
      } ${className}`}
    >
      <motion.p
        variants={fadeUp}
        className="eyebrow flex items-center gap-2.5"
      >
        <FlowerMark className="h-3.5 w-3.5 shrink-0" />
        <span>{eyebrow}</span>
      </motion.p>

      <motion.h2
        variants={fadeUp}
        className="h-section mt-4 max-w-[22ch] text-ivory"
      >
        {title}
      </motion.h2>

      <motion.span
        variants={fadeUp}
        aria-hidden="true"
        className={`mt-6 block h-px w-20 bg-gradient-to-r from-transparent via-gold to-transparent ${
          centered ? '' : 'from-gold via-gold/60'
        }`}
      />

      {lead ? (
        <motion.p
          variants={fadeUp}
          className={`mt-6 max-w-[58ch] text-[15px] leading-[1.8] text-muted sm:text-base ${
            centered ? 'mx-auto' : ''
          }`}
        >
          {lead}
        </motion.p>
      ) : null}
    </motion.div>
  )
}
