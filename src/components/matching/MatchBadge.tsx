const colors = ['bg-brand', 'bg-[#b3134f]', 'bg-[#0b6b74]', 'bg-[#a3480a]', 'bg-[#2450b8]']

export function MatchBadge({ number, className = '' }: { number: number; className?: string }) {
  return (
    <span
      className={`flex size-7 shrink-0 animate-pop items-center justify-center rounded-full text-sm font-bold text-white lg:hidden ${colors[(number - 1) % colors.length] ?? 'bg-brand'} ${className}`}
    >
      <span className="sr-only">Match </span>
      {number}
    </span>
  )
}
