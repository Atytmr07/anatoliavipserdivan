'use client'

import { motion } from 'framer-motion'
import { Clock, Crown, MapPin } from 'lucide-react'
import FlowerMark from './FlowerMark'
import SectionHeading from './SectionHeading'
import { fadeUp, staggerContainer, VIEWPORT } from '@/lib/motion'

const PILLS = [
  { icon: Clock, label: 'Her Gün Açık 10:00–19:30' },
  { icon: Crown, label: 'VIP Hizmet Anlayışı' },
  { icon: MapPin, label: 'Serdivan Merkez' },
]

export default function About() {
  return (
    <section
      id="hakkimizda"
      className="relative overflow-hidden bg-[#0B0A09] py-24 sm:py-28 lg:py-36"
    >
      {/* Yavaşça dönen büyük altın çiçek filigranı */}
      <FlowerMark className="spin-slow pointer-events-none absolute left-1/2 top-1/2 h-[130vw] w-[130vw] max-w-[900px] -translate-x-1/2 -translate-y-1/2 opacity-[0.045]" />

      {/* Merkezi ışıma */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[70vh] w-[110vw] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(194,149,57,0.08),transparent_65%)]"
      />

      <div className="container-luxe relative z-10">
        <SectionHeading eyebrow="HAKKIMIZDA" title="Güzelliği Bir Ayrıcalık Olarak Sunuyoruz" />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="mx-auto mt-12 flex max-w-3xl flex-col items-center text-center"
        >
          <motion.p
            variants={fadeUp}
            className="text-[15px] leading-[1.9] text-ivory/90 sm:text-lg"
          >
            Anatolia VIP Serdivan; güzelliği bir ayrıcalık olarak sunan, VIP
            hizmet anlayışıyla çalışan bir bakım salonudur. Lazer epilasyon,
            bölgesel incelme, cilt bakımı ve Dubai ışıltısından saç tasarımına
            kadar geniş bir hizmet yelpazesini, hijyenik ve konforlu bir ortamda
            sunuyoruz. Amacımız; kendini özel hissetmeni sağlayan, sana yakışan
            bir bakım deneyimi.
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="flourish mt-8 text-2xl text-gold sm:text-3xl"
          >
            Bir Güzellik Yap.
          </motion.p>

          {/* Bilgi rozetleri */}
          <motion.ul
            variants={staggerContainer}
            className="mt-12 flex w-full flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:flex-wrap sm:items-center"
          >
            {PILLS.map(({ icon: Icon, label }) => (
              <motion.li
                key={label}
                variants={fadeUp}
                className="flex min-h-[52px] items-center justify-center gap-3 rounded-full border border-hairline bg-canvas/60 px-6 py-3 transition-colors duration-500 hover:border-gold/60"
              >
                <Icon
                  className="h-[18px] w-[18px] shrink-0 text-gold"
                  strokeWidth={1.4}
                  aria-hidden="true"
                />
                <span className="font-body text-[13px] tracking-[0.1em] text-ivory sm:text-sm">
                  {label}
                </span>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </div>
    </section>
  )
}
