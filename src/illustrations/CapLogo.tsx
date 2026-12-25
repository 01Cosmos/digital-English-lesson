import type { IllustrationProps } from './types'

export function CapLogo({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 48 40" className={className} aria-hidden>
      <path d="M24 4 1 15l23 11 23-11z" fill="var(--color-ink)" />
      <path d="M10 22v9c0 3.500 6.500 7 14 7s14-3.500 14-7v-9l-14 6.700z" fill="var(--color-ink)" />
      <path d="M43 17v13" stroke="var(--color-ink)" strokeWidth="2.200" strokeLinecap="round" />
      <circle cx="43" cy="32" r="2.600" fill="var(--color-ink)" />
    </svg>
  )
}
