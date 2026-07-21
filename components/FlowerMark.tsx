import { useId } from 'react'

type FlowerMarkProps = {
  className?: string
  /** Dekoratif kullanımda true bırakın; anlam taşıyorsa title verin. */
  title?: string
}

/**
 * ANATOLIA imza motifi — logodaki 8 yapraklı altın çiçek/yıldız.
 * Bölüm başlıklarında glif, bölümler arasında ayraç ve
 * Hakkımızda bölümünde büyük filigran olarak yeniden kullanılır.
 */
export default function FlowerMark({ className, title }: FlowerMarkProps) {
  const uid = useId().replace(/:/g, '')
  const gradId = `flower-gold-${uid}`
  const coreId = `flower-core-${uid}`

  const petals = [0, 45, 90, 135, 180, 225, 270, 315]

  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role={title ? 'img' : 'presentation'}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E8C86B" />
          <stop offset="45%" stopColor="#C29539" />
          <stop offset="100%" stopColor="#9A7628" />
        </linearGradient>
        <radialGradient id={coreId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F3E3B4" />
          <stop offset="100%" stopColor="#C29539" />
        </radialGradient>
      </defs>

      <g fill={`url(#${gradId})`}>
        {petals.map((angle) => (
          <path
            key={angle}
            d="M50 3 C 57.5 23 61 35 50 50 C 39 35 42.5 23 50 3 Z"
            transform={`rotate(${angle} 50 50)`}
          />
        ))}
      </g>

      {/* İnce iç halka + merkez — logodaki altın çekirdek */}
      <circle
        cx="50"
        cy="50"
        r="11"
        fill="none"
        stroke={`url(#${gradId})`}
        strokeWidth="1.4"
        opacity="0.8"
      />
      <circle cx="50" cy="50" r="5" fill={`url(#${coreId})`} />
    </svg>
  )
}
