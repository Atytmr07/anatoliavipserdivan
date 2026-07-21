import FlowerMark from './FlowerMark'

/** Bölümler arasında ince altın saç teli + ortada çiçek motifi. */
export default function Divider({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`container-luxe flex items-center gap-5 py-2 ${className}`}
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/40" />
      <FlowerMark className="h-4 w-4 shrink-0 opacity-70" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/40" />
    </div>
  )
}
