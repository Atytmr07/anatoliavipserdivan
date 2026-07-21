'use client'

import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import SectionHeading from './SectionHeading'
import FlowerMark from './FlowerMark'
import { PRICES, SITE } from '@/lib/site'
import { fadeUp, goldSpring, staggerContainer, VIEWPORT } from '@/lib/motion'

export default function Pricing() {
  return (
    <section
      id="fiyatlar"
      className="relative overflow-hidden bg-surface py-24 sm:py-28 lg:py-36"
    >
      {/* Yumuşak altın ışıma */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[40vh] w-[110vw] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(194,149,57,0.10),transparent_70%)]"
      />

      <div className="container-luxe relative z-10">
        <SectionHeading
          eyebrow="FİYATLAR"
          title="Şeffaf VIP Fiyatlandırma"
          lead="Sürprizsiz, net fiyatlar. Aşağıdaki tutarlar salonumuzun güncel hizmet menüsünden alınmıştır."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="gold-frame mx-auto mt-14 max-w-3xl bg-panel p-5 shadow-panel sm:mt-16 sm:p-10"
        >
          <ul className="relative z-10">
            {PRICES.map((item, index) => (
              <motion.li
                key={item.service}
                variants={fadeUp}
                className={`group flex flex-col gap-1.5 py-5 transition-colors duration-500 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8 ${
                  index !== 0 ? 'border-t border-hairline' : ''
                }`}
              >
                <div className="flex items-baseline gap-3">
                  <FlowerMark className="h-3 w-3 shrink-0 translate-y-0.5 opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
                  <div>
                    <h3 className="font-body text-[15px] font-normal leading-snug tracking-[0.03em] text-ivory sm:text-[17px]">
                      {item.service}
                    </h3>
                    {item.note ? (
                      <p className="mt-1 text-[13px] leading-relaxed text-muted">
                        {item.note}
                      </p>
                    ) : null}
                  </div>
                </div>

                {item.onRequest ? (
                  <a
                    href={SITE.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Saç kesim, ombre, boya ve masaj fiyatları için WhatsApp'tan yazın"
                    className="shrink-0 pl-6 font-body text-[14px] tracking-[0.04em] text-gold underline decoration-gold/40 underline-offset-4 transition-colors duration-300 hover:text-gold-light sm:pl-0 sm:text-right"
                  >
                    {item.price}
                  </a>
                ) : (
                  <span className="shrink-0 whitespace-nowrap pl-6 font-display text-xl tracking-[0.06em] text-foil sm:pl-0 sm:text-right sm:text-2xl">
                    {item.price.replace('₺', '')}
                    {/* Cinzel'de ₺ glifi yok — para birimi Jost ile yazılır */}
                    <span className="ml-0.5 font-body text-[0.78em] font-medium">
                      ₺
                    </span>
                  </span>
                )}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Not + CTA */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="mx-auto mt-10 flex max-w-3xl flex-col items-center gap-6 text-center"
        >
          <motion.p
            variants={fadeUp}
            className="max-w-[52ch] text-[14px] leading-[1.8] text-muted"
          >
            Kampanyalar için sınırlı kontenjan — güncel fiyatlar için
            WhatsApp&apos;tan yazın.
          </motion.p>

          <motion.a
            variants={fadeUp}
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp üzerinden güncel fiyat ve randevu bilgisi al"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            transition={goldSpring}
            className="btn-gold w-full max-w-sm sm:w-auto"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp&apos;tan Fiyat Al
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
