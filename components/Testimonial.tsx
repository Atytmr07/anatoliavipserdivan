'use client'

import { motion } from 'framer-motion'
import FlowerMark from './FlowerMark'
import { fadeUp, staggerContainer, VIEWPORT } from '@/lib/motion'

type Review = {
  quote: string
  author: string
  source: string
  when: string
}

/**
 * Yorumlar — şimdilik tek bir gerçek Google değerlendirmesi öne çıkarılıyor.
 * Yeni yorumlar bu diziye eklenerek kolayca çoğaltılabilir.
 */
const REVIEWS: Review[] = [
  {
    quote:
      "Mükemmel bir işçilik, özellikle Seyhan Hanım'a çok teşekkür ederim, emeğine sağlık. Gerçekten çok memnun kaldım.",
    author: 'Buse Yusra Köse',
    source: 'Google değerlendirmesi',
    when: '3 hafta önce',
  },
]

export default function Testimonial() {
  const featured = REVIEWS[0]

  return (
    <section
      id="yorumlar"
      className="relative overflow-hidden bg-surface py-24 sm:py-28 lg:py-32"
    >
      {/* Üst ve alt altın saç teli */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent"
      />
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent"
      />

      <div className="container-luxe">
        <motion.figure
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="relative mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          {/* Büyük altın tırnak glifi */}
          <motion.span
            variants={fadeUp}
            aria-hidden="true"
            className="pointer-events-none select-none font-display text-[110px] leading-[0.6] text-gold/25 sm:text-[150px]"
          >
            &ldquo;
          </motion.span>

          <motion.blockquote
            variants={fadeUp}
            className="mt-6 font-flourish text-2xl italic leading-[1.55] text-ivory sm:text-3xl lg:text-[2.15rem]"
          >
            {featured.quote}
          </motion.blockquote>

          <motion.span
            variants={fadeUp}
            aria-hidden="true"
            className="mt-9 flex items-center gap-4"
          >
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold/50" />
            <FlowerMark className="h-4 w-4" />
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold/50" />
          </motion.span>

          <motion.figcaption variants={fadeUp} className="mt-6">
            <span className="block font-display text-sm uppercase tracking-[0.16em] text-gold-light sm:text-base">
              {featured.author}
            </span>
            <span className="mt-2 block font-body text-[13px] tracking-[0.08em] text-muted">
              {featured.source} · {featured.when}
            </span>
          </motion.figcaption>
        </motion.figure>
      </div>
    </section>
  )
}
