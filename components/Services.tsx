'use client'

import { motion } from 'framer-motion'
import {
  Activity,
  Droplets,
  Flower2,
  Gem,
  Hand,
  Palette,
  Scan,
  Scissors,
  Sparkles,
  Sun,
  Waves,
  Wand2,
  Wind,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import SectionHeading from './SectionHeading'
import { fadeUp, staggerContainer, VIEWPORT } from '@/lib/motion'

type Service = { name: string; benefit: string; icon: LucideIcon }
type Category = { title: string; icon: LucideIcon; services: Service[] }

const CATEGORIES: Category[] = [
  {
    title: 'Vücut & İncelme',
    icon: Activity,
    services: [
      {
        name: 'EMS Bölgesel İncelme',
        benefit: 'Kas çalıştıran elektro uyarımla sıkılaşmış, toparlanmış hatlar.',
        icon: Zap,
      },
      {
        name: 'G5 Bölgesel İncelme',
        benefit: 'Derin masaj etkisiyle selülit görünümünde belirgin rahatlama.',
        icon: Waves,
      },
      {
        name: 'Yüz Germe & Gıdı Toparlama',
        benefit: 'Çene hattını netleştiren, dinlenmiş ve genç bir yüz ifadesi.',
        icon: Scan,
      },
      {
        name: 'Tüm Vücut Lazer Epilasyon',
        benefit: 'Tüm bölgelerde pürüzsüz, tıraş derdinden arınmış bir cilt.',
        icon: Wand2,
      },
    ],
  },
  {
    title: 'Cilt & Işıltı',
    icon: Sun,
    services: [
      {
        name: 'Cilt Bakımı',
        benefit: 'Cildi derinlemesine arındıran, nem dengesini geri veren bakım.',
        icon: Droplets,
      },
      {
        name: 'Dubai Işıltısı',
        benefit: 'Özel gecelere hazırlayan, ipeksi ve ışıldayan bir cilt görünümü.',
        icon: Sparkles,
      },
    ],
  },
  {
    title: 'El & Ayak',
    icon: Hand,
    services: [
      {
        name: 'Manikür & Pedikür',
        benefit: 'Kusursuz şekillendirme ve uzun süre bozulmayan zarif bir renk.',
        icon: Gem,
      },
    ],
  },
  {
    title: 'Saç & Rahatlama',
    icon: Wind,
    services: [
      {
        name: 'Saç Kesim',
        benefit: 'Yüz hatlarına özel tasarlanan, kolay taşınan bir form.',
        icon: Scissors,
      },
      {
        name: 'Ombre & Boya',
        benefit: 'Ten rengine göre seçilen, doğal geçişli ve parlak renk çalışması.',
        icon: Palette,
      },
      {
        name: 'Masaj',
        benefit: 'Gün boyu biriken yorgunluğu alan, sakinleştirici dokunuşlar.',
        icon: Flower2,
      },
    ],
  },
]

export default function Services() {
  return (
    <section id="hizmetler" className="relative bg-canvas py-24 sm:py-28 lg:py-36">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="HİZMETLER"
          title="VIP Bakım Menümüz"
          lead="Vücut şekillendirmeden cilt ışıltısına, saç tasarımından el-ayak bakımına kadar tüm hizmetlerimiz tek bir çatı altında, hijyenik ve konforlu bir ortamda sunulur."
        />

        <motion.ul
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="mt-14 grid grid-cols-1 gap-5 sm:mt-16 md:grid-cols-2 lg:gap-6"
        >
          {CATEGORIES.map((category) => {
            const CategoryIcon = category.icon
            return (
              <motion.li key={category.title} variants={fadeUp}>
                <motion.article
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
                  className="group surface-card h-full p-6 transition-colors duration-500 ease-luxe hover:border-gold/60 sm:p-8"
                >
                  {/* Kategori başlığı */}
                  <div className="flex items-center gap-4 border-b border-hairline pb-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-hairline bg-panel transition-colors duration-500 group-hover:border-gold/60">
                      <CategoryIcon
                        className="h-5 w-5 text-gold"
                        strokeWidth={1.4}
                        aria-hidden="true"
                      />
                    </span>
                    <h3 className="font-display text-lg uppercase tracking-[0.12em] text-ivory sm:text-xl">
                      {category.title}
                    </h3>
                  </div>

                  {/* Hizmetler */}
                  <ul className="mt-5 flex flex-col gap-5">
                    {category.services.map((service) => {
                      const ServiceIcon = service.icon
                      return (
                        <li key={service.name} className="flex gap-4">
                          <ServiceIcon
                            className="mt-1 h-[18px] w-[18px] shrink-0 text-gold/80"
                            strokeWidth={1.4}
                            aria-hidden="true"
                          />
                          <div>
                            <h4 className="font-body text-[15px] font-medium tracking-[0.04em] text-ivory sm:text-base">
                              {service.name}
                            </h4>
                            <p className="mt-1 text-[14px] leading-[1.7] text-muted">
                              {service.benefit}
                            </p>
                          </div>
                        </li>
                      )
                    })}
                  </ul>
                </motion.article>
              </motion.li>
            )
          })}
        </motion.ul>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="mt-10 text-center text-sm text-muted"
        >
          Fiyat listemizi{' '}
          <a
            href="#fiyatlar"
            aria-label="Fiyatlar bölümüne git"
            className="border-b border-gold/50 text-gold transition-colors duration-300 hover:text-gold-light"
          >
            Fiyatlar
          </a>{' '}
          bölümünde bulabilirsiniz.
        </motion.p>
      </div>
    </section>
  )
}
