import type { ReactNode } from 'react'
import type { MatchingIconName } from '../types/lesson'
import type { IllustrationProps } from './types'

const blue = '#3d4fae'
const navy = '#2b2463'
const pale = '#eef0ff'

const icons: Record<MatchingIconName, ReactNode> = {
  music: (
    <g fill={blue}>
      <path d="M16 8 42 3v28h-4.500V14.500l-17 3.300V37H16z" />
      <ellipse cx="13.500" cy="37" rx="7.500" ry="6" />
      <ellipse cx="35" cy="31.500" rx="7.500" ry="6" />
    </g>
  ),
  dog: (
    <g fill={navy}>
      <ellipse cx="8" cy="22" rx="5" ry="6.500" transform="rotate(-20 8 22)" />
      <ellipse cx="18" cy="11" rx="5.200" ry="7.500" transform="rotate(-6 18 11)" />
      <ellipse cx="30" cy="11" rx="5.200" ry="7.500" transform="rotate(6 30 11)" />
      <ellipse cx="40" cy="22" rx="5" ry="6.500" transform="rotate(20 40 22)" />
      <path d="M24 21c7 0 14 9 14 15.500 0 4-3 6.500-6.500 6.500-3 0-4.500-1.500-7.500-1.500S19.500 43 16.500 43C13 43 10 40.500 10 36.500 10 30 17 21 24 21z" />
    </g>
  ),
  smell: (
    <g fill="none" stroke={blue} strokeWidth="4.200" strokeLinecap="round">
      <path d="M12 41c-7-7 5-12 0-21-1.500-3-1-5 1-7" />
      <path d="M24 44c-8-9 7-15 1-25-2.500-5-1-9 2-13" />
      <path d="M37 41c-7-7 5-12 0-21-1.500-3-1-5 1-7" />
    </g>
  ),
  parking: (
    <>
      <path d="M11 11.500C12 8.500 14 7 17 7h14c3 0 5 1.500 6 4.500l3 9c2.500 1 4 3 4 6V38a3 3 0 0 1-3 3h-3a3 3 0 0 1-3-3v-2H13v2a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V26.500c0-3 1.500-5 4-6z" fill={blue} />
      <path d="M15.500 12h17l2.500 8H13z" fill={pale} />
      <circle cx="11.500" cy="28" r="3" fill={pale} />
      <circle cx="36.500" cy="28" r="3" fill={pale} />
      <path d="M19 30h10" stroke={pale} strokeWidth="2.500" strokeLinecap="round" />
    </>
  ),
  laundry: (
    <>
      <rect x="6" y="3" width="36" height="42" rx="5" fill={blue} />
      <path d="M6 13.500h36" stroke={pale} strokeWidth="2" />
      <path d="M12 8.500h8" stroke={pale} strokeWidth="2.600" strokeLinecap="round" />
      <circle cx="35" cy="8.500" r="2" fill={pale} />
      <circle cx="24" cy="29" r="11" fill={pale} />
      <circle cx="24" cy="29" r="8" fill="#8fa0e8" />
      <path d="M16.500 30c3-3 5 2 8 0s4-2 7 0a8 8 0 0 1-15 0z" fill={navy} />
    </>
  ),
}

export function MatchingIcon({ name, className }: IllustrationProps & { name: MatchingIconName }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      {icons[name]}
    </svg>
  )
}
