'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Instagram } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { SITE } from '@/lib/site'
import { fadeUp, goldSpring, staggerContainer, VIEWPORT } from '@/lib/motion'

/* --- YER TUTUCU GÖRSELLER ---------------------------------------------------
   Aşağıdaki dosyalar /public/images/ klasöründe yer alan geçici yer
   tutuculardır. Salon sahibi aynı dosya adlarıyla kendi fotoğraflarını
   (.jpg/.webp) koyup buradaki uzantıları güncelleyerek galeriyi
   saniyeler içinde gerçek karelerle değiştirebilir.
   Önerilen ölçüler: dikey 1000×1250, yatay 1600×1000.
--------------------------------------------------------------------------- */
const FRAMES = [
  {
    src: '/images/galeri-1.jpg',
    caption: 'CİLT BAKIMI',
    alt: 'Anatolia VIP Serdivan salonunda uygulanan profesyonel cilt bakımı seansı',
    className:
      'col-span-2 aspect-[4/3] sm:col-span-1 sm:aspect-[4/5] lg:col-span-5 lg:aspect-[4/5]',
  },
  {
    src: '/images/galeri-2.jpg',
    caption: 'SAÇ',
    alt: 'Salonda tamamlanan ombre ve saç tasarımı çalışması',
    className:
      'col-span-2 aspect-[16/10] sm:col-span-1 sm:aspect-[4/5] lg:col-span-7 lg:aspect-[16/11]',
  },
  {
    src: '/images/galeri-3.jpg',
    caption: 'LAZER',
    alt: 'Tüm vücut lazer epilasyon uygulaması için hazırlanmış hijyenik kabin',
    className: 'col-span-1 aspect-square lg:col-span-4',
  },
  {
    src: '/images/galeri-4.jpg',
    caption: 'MANİKÜR',
    alt: 'Manikür ve pedikür sonrası zarif tırnak tasarımı detayı',
    className: 'col-span-1 aspect-square lg:col-span-4',
  },
  {
    src: '/images/galeri-5.jpg',
    caption: 'DUBAİ IŞILTISI',
    alt: 'Dubai ışıltısı uygulaması sonrası ışıldayan cilt görünümü',
    className: 'col-span-2 aspect-[16/9] lg:col-span-4 lg:aspect-square',
  },
  {
    src: '/images/galeri-6.jpg',
    caption: 'SALON',
    alt: 'Anatolia VIP Serdivan salonunun altın detaylı, koyu tonlu iç mekânı',
    className: 'col-span-2 aspect-[16/9] lg:col-span-12 lg:aspect-[16/5]',
  },
]

export default function Gallery() {
  return (
    <section id="galeri" className="relative bg-canvas py-24 sm:py-28 lg:py-36">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="GALERİ"
          title="Salondan Kareler"
          lead="Uygulamalarımızdan ve salonumuzun atmosferinden seçtiğimiz kareler."
        />

        <motion.ul
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="mt-14 grid grid-cols-2 gap-3 sm:mt-16 sm:gap-4 lg:grid-cols-12"
        >
          {FRAMES.map((frame) => (
            <motion.li
              key={frame.src}
              variants={fadeUp}
              className={`group relative overflow-hidden border border-hairline transition-colors duration-500 ease-luxe hover:border-gold/60 ${frame.className}`}
            >
              <Image
                src={frame.src}
                alt={frame.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-[900ms] ease-luxe group-hover:scale-[1.06]"
              />

              {/* Alt karartma — başlık çipinin okunurluğu için */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas/85 via-canvas/10 to-transparent"
              />

              {/* Cinzel başlık çipi */}
              <span className="absolute bottom-3 left-3 border border-hairline bg-canvas/70 px-2.5 py-1 font-display text-[10px] tracking-[0.18em] text-gold-light backdrop-blur-sm sm:bottom-4 sm:left-4 sm:text-[11px]">
                {frame.caption}
              </span>
            </motion.li>
          ))}
        </motion.ul>

        {/* Instagram çağrısı */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="mt-12 flex justify-center"
        >
          <motion.a
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram sayfamızı ziyaret edin: anatoliavipserdivann"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            transition={goldSpring}
            className="flex min-h-[52px] w-full max-w-md items-center justify-center gap-3 border border-hairline bg-surface px-6 text-center transition-colors duration-500 hover:border-gold/60 sm:w-auto"
          >
            <Instagram className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
            <span className="font-body text-[14px] tracking-[0.08em] text-ivory">
              {SITE.instagramHandle}{' '}
              <span className="text-muted">· {SITE.followers}</span>
            </span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
