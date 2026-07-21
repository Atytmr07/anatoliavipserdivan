'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Clock, Instagram, MapPin, MessageCircle } from 'lucide-react'
import FlowerMark from './FlowerMark'
import { SITE } from '@/lib/site'
import { goldSpring, LUXE_EASE } from '@/lib/motion'

const TRUST = [
  { icon: Clock, label: SITE.hours },
  { icon: MapPin, label: SITE.address.short },
  { icon: Instagram, label: SITE.instagramHandle },
]

export default function Hero() {
  return (
    <header
      id="hero"
      className="gold-frame relative flex min-h-[100svh] w-full items-center overflow-hidden bg-canvas"
    >
      {/* --- ARKA PLAN GÖRSELİ ---------------------------------------------
          YER TUTUCU: /public/images/hero-salon.jpg
          Salon sahibi bu dosyayı kendi karşılama/portre fotoğrafıyla
          değiştirebilir (önerilen: 1920×1280, koyu tonlu). ------------------ */}
      <Image
        src="/images/hero-salon.jpg"
        alt="Anatolia VIP Serdivan güzellik salonunun sıcak altın ışıklı karşılama alanı"
        fill
        priority
        sizes="100vw"
        className="pointer-events-none select-none object-cover opacity-25"
      />

      {/* Koyu katman — altın metnin okunurluğu için */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-canvas/95 via-canvas/85 to-canvas"
      />
      <div aria-hidden="true" className="vignette" />

      {/* Üstten geçen yumuşak altın ışıma */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-18%] h-[55vh] w-[120vw] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(194,149,57,0.16),transparent_65%)]"
      />

      <div className="container-luxe relative z-10 flex flex-col items-center py-28 text-center sm:py-32 lg:py-36">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.14, delayChildren: 0.15 } },
          }}
          className="flex w-full flex-col items-center"
        >
          {/* Eyebrow */}
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.8, ease: LUXE_EASE },
              },
            }}
            className="eyebrow flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1"
          >
            <FlowerMark className="h-3.5 w-3.5 shrink-0" />
            <span>ANATOLİA VİP · SERDİVAN — SAKARYA</span>
          </motion.p>

          {/* Ana başlık — altın varak + açılışta bir kez parıltı */}
          <motion.h1
            variants={{
              hidden: { opacity: 0, scale: 0.96, y: 20 },
              show: {
                opacity: 1,
                scale: 1,
                y: 0,
                transition: { duration: 1.2, ease: LUXE_EASE },
              },
            }}
            className="h-hero text-foil shimmer-once mt-6 max-w-[16ch]"
          >
            Bir Güzellik Yap
          </motion.h1>

          {/* Zarif ara cümle */}
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.8, ease: LUXE_EASE },
              },
            }}
            className="flourish mt-5 text-xl text-gold/90 sm:text-2xl"
          >
            Güzellik bir ayrıcalıktır.
          </motion.p>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.8, ease: LUXE_EASE },
              },
            }}
            className="mt-6 max-w-[46ch] text-[15px] leading-[1.8] text-muted sm:text-lg"
          >
            Lazerden cilt bakımına, bölgesel incelmeden saç tasarımına — VIP
            dokunuşla kendine iyi bak.
          </motion.p>

          {/* CTA'lar */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.8, ease: LUXE_EASE },
              },
            }}
            className="mt-10 flex w-full max-w-sm flex-col gap-3.5 sm:max-w-none sm:flex-row sm:justify-center"
          >
            <motion.a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp üzerinden randevu al"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              transition={goldSpring}
              className="btn-gold"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Randevu Al
            </motion.a>

            <motion.a
              href="#hizmetler"
              aria-label="Hizmetler bölümüne git"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              transition={goldSpring}
              className="btn-ghost"
            >
              Hizmetleri Gör
            </motion.a>
          </motion.div>

          {/* Güven şeridi */}
          <motion.ul
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.8, ease: LUXE_EASE },
              },
            }}
            className="mt-14 flex w-full flex-col items-center justify-center gap-3 border-t border-hairline pt-7 text-[13px] tracking-[0.1em] text-muted sm:flex-row sm:gap-8"
          >
            {TRUST.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2.5">
                <Icon className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{label}</span>
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </div>

      {/* Aşağı kaydır göstergesi */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 sm:block"
      >
        <span className="block h-12 w-px bg-gradient-to-b from-transparent via-gold/60 to-transparent" />
      </motion.div>
    </header>
  )
}
