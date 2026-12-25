import type { IllustrationProps } from './types'

export function HomeIcon({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path
        d="M22 4.500h4v6l3.600 3.300c1 .9.300 2.700-1.100 2.700H27v9.500a2 2 0 0 1-2 2h-5.500V20h-7v8H7a2 2 0 0 1-2-2v-9.500H3.500c-1.400 0-2.100-1.800-1.100-2.700L14.600 2.600a2 2 0 0 1 2.800 0L22 6.800z"
        fill="var(--color-ink)"
      />
    </svg>
  )
}
