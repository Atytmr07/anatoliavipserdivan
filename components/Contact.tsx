'use client'

import { motion } from 'framer-motion'
import { Clock, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { SITE } from '@/lib/site'
import { fadeUp, goldSpring, staggerContainer, VIEWPORT } from '@/lib/motion'

export default function Contact() {
  return (
    <section id="iletisim" className="relative bg-canvas py-24 sm:py-28 lg:py-36">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="İLETİŞİM"
          title="Randevunu Oluştur"
          lead="Randevu için en hızlı yol WhatsApp. Yaz, sana uygun saati birlikte belirleyelim."
        />

        <div className="mt-14 grid grid-cols-1 gap-8 sm:mt-16 lg:grid-cols-2 lg:gap-10">
          {/* --- SOL: Bilgiler --- */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            className="surface-card flex flex-col p-6 sm:p-9"
          >
            <ul className="flex flex-col gap-7">
              <motion.li variants={fadeUp} className="flex gap-4">
                <MapPin
                  className="mt-1 h-5 w-5 shrink-0 text-gold"
                  strokeWidth={1.4}
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-body text-[11px] uppercase tracking-[0.2em] text-muted">
                    Adres
                  </h3>
                  <a
                    href={SITE.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Salonun adresini Google Haritalar'da aç"
                    className="mt-1.5 block text-[15px] leading-[1.7] text-ivory transition-colors duration-300 hover:text-gold-light sm:text-base"
                  >
                    {SITE.address.full}
                  </a>
                </div>
              </motion.li>

              <motion.li variants={fadeUp} className="flex gap-4">
                <Phone
                  className="mt-1 h-5 w-5 shrink-0 text-gold"
                  strokeWidth={1.4}
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-body text-[11px] uppercase tracking-[0.2em] text-muted">
                    Telefon / WhatsApp
                  </h3>
                  <a
                    href={SITE.phoneHref}
                    aria-label={`Telefonla ara: ${SITE.phoneDisplay}`}
                    className="mt-1.5 block font-display text-xl tracking-[0.08em] text-foil transition-opacity duration-300 hover:opacity-80 sm:text-2xl"
                  >
                    {SITE.phoneDisplay}
                  </a>
                </div>
              </motion.li>

              <motion.li variants={fadeUp} className="flex gap-4">
                <Clock
                  className="mt-1 h-5 w-5 shrink-0 text-gold"
                  strokeWidth={1.4}
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-body text-[11px] uppercase tracking-[0.2em] text-muted">
                    Çalışma Saatleri
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-[1.7] text-ivory sm:text-base">
                    {SITE.hoursLong}
                  </p>
                </div>
              </motion.li>

              <motion.li variants={fadeUp} className="flex gap-4">
                <Instagram
                  className="mt-1 h-5 w-5 shrink-0 text-gold"
                  strokeWidth={1.4}
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-body text-[11px] uppercase tracking-[0.2em] text-muted">
                    Instagram
                  </h3>
                  <a
                    href={SITE.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Güzellik salonu Instagram hesabı: anatoliavipserdivann"
                    className="mt-1.5 block text-[15px] text-ivory transition-colors duration-300 hover:text-gold-light sm:text-base"
                  >
                    {SITE.instagramHandle}
                  </a>
                  <a
                    href={SITE.instagramKuafor}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Kuaför Instagram hesabı: anatoliavipserdivan_kuafor"
                    className="mt-1 block text-[15px] text-muted transition-colors duration-300 hover:text-gold-light sm:text-base"
                  >
                    Kuaför: {SITE.instagramKuaforHandle}
                  </a>
                </div>
              </motion.li>
            </ul>

            {/* Ana eylem: WhatsApp + Ara */}
            <motion.div
              variants={fadeUp}
              className="mt-9 flex flex-col gap-3.5 border-t border-hairline pt-8 sm:flex-row"
            >
              <motion.a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp üzerinden randevu al"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                transition={goldSpring}
                className="btn-gold flex-1 !px-5 text-center"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                WhatsApp&apos;tan Randevu Al
              </motion.a>

              <motion.a
                href={SITE.phoneHref}
                aria-label={`Hemen ara: ${SITE.phoneDisplay}`}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                transition={goldSpring}
                className="btn-ghost sm:w-auto"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                Hemen Ara
              </motion.a>
            </motion.div>
          </motion.div>

          {/* --- SAĞ: Harita --- */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            className="min-h-[340px] border border-hairline p-2 sm:min-h-[420px] lg:min-h-0"
          >
            <div className="h-full w-full overflow-hidden border border-hairline">
              <iframe
                title="Anatolia VIP Serdivan konumu — İstiklal Mahallesi, Bağlar Caddesi No: 93/C, Serdivan / Sakarya"
                src={SITE.mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-full min-h-[320px] w-full grayscale-[0.35] contrast-[1.05]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
