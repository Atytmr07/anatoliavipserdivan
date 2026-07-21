import FlowerMark from './FlowerMark'

type WordmarkProps = {
  /** Alt satırdaki "VIP SERDİVAN" etiketini göster. */
  showTagline?: boolean
  size?: 'sm' | 'md' | 'lg' | 'xl'
  /** Açılışta bir kez geçen altın parıltı (yalnızca hero/footer için). */
  shimmer?: boolean
  className?: string
}

const SIZES = {
  sm: { mark: 'h-6 w-6', text: 'text-lg', tag: 'text-[9px]' },
  md: {
    mark: 'h-8 w-8 sm:h-9 sm:w-9',
    text: 'text-xl sm:text-2xl',
    tag: 'text-[9px] sm:text-[10px]',
  },
  lg: { mark: 'h-12 w-12', text: 'text-3xl sm:text-4xl', tag: 'text-[11px]' },
  xl: {
    mark: 'h-14 w-14 sm:h-20 sm:w-20',
    text: 'text-4xl sm:text-6xl lg:text-7xl',
    tag: 'text-xs',
  },
} as const

/**
 * "❋ ANATOLIA" kilit tasarımı — Navbar ve Footer'da ortak kullanılır.
 * Not: Marka yazımı logodaki gibi noktasız "ANATOLIA"dır; bu yüzden
 * metin CSS ile büyütülmez, doğrudan büyük harfle yazılır.
 */
export default function Wordmark({
  showTagline = false,
  size = 'md',
  shimmer = false,
  className = '',
}: WordmarkProps) {
  const s = SIZES[size]

  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <FlowerMark className={`${s.mark} shrink-0`} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-bold text-foil ${
            shimmer ? 'shimmer-once' : ''
          } ${s.text} tracking-[0.18em]`}
        >
          ANATOLIA
        </span>
        {showTagline ? (
          <span
            className={`mt-1.5 font-body tracking-[0.3em] text-muted ${s.tag}`}
          >
            VIP SERDİVAN
          </span>
        ) : null}
      </span>
    </span>
  )
}
