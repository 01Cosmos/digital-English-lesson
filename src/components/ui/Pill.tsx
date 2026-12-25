import type { ReactNode } from 'react'

export function Pill({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-block whitespace-nowrap rounded-full bg-linear-to-b from-brand-light to-brand px-4 py-1.5 font-semibold text-white ${className}`}
    >
      {children}
    </span>
  )
}
