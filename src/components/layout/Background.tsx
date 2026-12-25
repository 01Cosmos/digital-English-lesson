export function Background({ variant }: { variant: 'welcome' | 'inner' }) {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-lavender-50">
      {variant === 'welcome' ? (
        <>
          <svg viewBox="0 0 460 90" preserveAspectRatio="none" className="absolute left-0 top-0 h-1/4 w-3/5">
            <path d="M0 0h440c-30 34-80 26-130 40S200 92 120 72 30 62 0 78z" fill="var(--color-lavender-100)" />
          </svg>
          <svg viewBox="0 0 200 120" preserveAspectRatio="none" className="absolute right-0 top-0 h-1/5 w-1/4">
            <path d="M70 0h130v120c-20-10-22-48-54-58S84 40 70 0z" fill="var(--color-lavender-200)" />
          </svg>
          <svg viewBox="0 0 100 66" className="absolute bottom-0 left-0 w-36 md:w-52">
            <path d="M0 0c26 4 34 22 52 34s36 14 48 32H0z" fill="var(--color-lavender-500)" />
          </svg>
        </>
      ) : (
        <>
          <svg viewBox="0 0 300 200" preserveAspectRatio="none" className="absolute right-0 top-0 h-1/2 w-2/5">
            <path d="M60 0h240v190c-30-20-20-80-80-96S90 60 60 0z" fill="var(--color-lavender-100)" />
          </svg>
          <svg viewBox="0 0 400 120" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-1/4 w-3/5">
            <path d="M0 10c60-24 100 30 180 40s160 20 220 70H0z" fill="var(--color-lavender-100)" />
          </svg>
        </>
      )}
    </div>
  )
}
