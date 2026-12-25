import type { ReactNode } from 'react'
import type { CharacterName } from '../types/lesson'
import { Face, Neck } from './Face'
import { c } from './palette'
import type { IllustrationProps } from './types'

function Waitress() {
  return (
    <>
      <path d="M0-60C-46-60-53-20-50 16-48 44-60 60-52 84-30 92 30 92 52 84 60 60 48 44 50 16 53-20 46-60 0-60Z" fill={c.hairDark} />
      <Neck />
      <path d="M-20 58C-48 62-66 72-70 98L-74 125H74L70 98C66 72 48 62 20 58L0 76Z" fill={c.white} />
      <path d="M-24 60-36 64C-42 84-40 104-42 125H42C40 104 42 84 36 64L24 60 0 104Z" fill={c.navy} />
      <path d="M-20 57 0 74-14 86-27 63ZM20 57 0 74 14 86 27 63Z" fill={c.paper} stroke={c.shade} />
      <path d="M0 76-14 69V85ZM0 76 14 69V85Z" fill={c.red} />
      <circle cy="76.500" r="4" fill={c.redDark} />
      <path d="M-56 96-54 125M56 96 54 125" stroke={c.shade} strokeWidth="2.500" strokeLinecap="round" />
      <Face mood="sorry" look={4} lashes />
      <path d="M8-59C-42-64-50-22-43 14-38 2-37-14-28-24-10-26 6-32 14-42 20-30 32-24 36-12 40-2 41 6 43 14 51-24 44-56 8-59Z" fill={c.hairDark} />
      <path d="M-30-38Q-14-50 4-51" fill="none" stroke={c.hairDarkLight} strokeWidth="4" strokeLinecap="round" />
    </>
  )
}

function HappyCustomer() {
  return (
    <>
      <path d="M0-60C-48-60-56-20-52 12-50 34-64 48-56 70-50 88-26 82-20 70H20C26 82 50 88 56 70 64 48 50 34 52 12 56-20 48-60 0-60Z" fill={c.hairBrown} />
      <Neck />
      <path d="M-22 58C-50 62-66 72-70 98L-74 125H74L70 98C66 72 50 62 22 58Q0 82-22 58Z" fill="#a984dc" />
      <path d="M-22 58Q0 82 22 58" fill="none" stroke="#8c63c6" strokeWidth="4" strokeLinecap="round" />
      <Face mood="happy" look={4} lashes />
      <path d="M-10-59C-48-56-52-18-44 18-40 4-40-8-32-18-20-32-8-38-6-48 4-32 28-30 36-12 40-2 41 8 44 18 54-24 42-64-10-59Z" fill={c.hairBrown} />
      <path d="M4-51Q28-46 38-24" fill="none" stroke={c.hairBrownLight} strokeWidth="4" strokeLinecap="round" />
      <path d="M42 126Q44 112 53 100" fill="none" stroke="#8c63c6" strokeWidth="25" strokeLinecap="round" />
      <path d="M53 102 57 90" stroke={c.skin} strokeWidth="14" strokeLinecap="round" />
      <path d="M53 76 56 56" stroke={c.skin} strokeWidth="9.500" strokeLinecap="round" />
      <rect x="47" y="68" width="27" height="28" rx="9" fill={c.skin} />
      <path d="M60 75.500H72M60 82.500H72M60 89.500H70" stroke={c.skinShade} strokeWidth="2" strokeLinecap="round" />
    </>
  )
}

function UnhappyCustomer() {
  return (
    <>
      <Neck />
      <path d="M-22 58C-50 62-68 72-72 98L-76 125H76L72 98C68 72 50 62 22 58Q0 80-22 58Z" fill={c.greenDark} />
      <path d="M-22 58Q0 80 22 58" fill="none" stroke="#2b5f3d" strokeWidth="5" strokeLinecap="round" />
      <path d="M-54 98-51 125M54 98 51 125" stroke="#2b5f3d" strokeWidth="2.800" strokeLinecap="round" />
      <Face mood="unhappy" look={-3} />
      <path d="M-38 0C-52-28-44-54-20-56-10-68 24-66 32-54 50-48 48-20 38 0 37-8 36-16 32-22 18-18 6-24-2-30-8-22-22-18-32-20-36-14-37-8-38 0Z" fill={c.hairDark} />
      <path d="M-22-46Q-6-56 12-53" fill="none" stroke={c.hairDarkLight} strokeWidth="4" strokeLinecap="round" />
    </>
  )
}

const characters: Record<CharacterName, { label: string; drawing: ReactNode }> = {
  waitress: { label: 'A waitress who looks sorry', drawing: <Waitress /> },
  happyCustomer: { label: 'A happy customer with a thumb up', drawing: <HappyCustomer /> },
  unhappyCustomer: { label: 'An unhappy customer', drawing: <UnhappyCustomer /> },
}

export function Character({ name, className }: IllustrationProps & { name: CharacterName }) {
  const { label, drawing } = characters[name]
  return (
    <svg viewBox="-78 -70 156 190" className={className} role="img" aria-label={label}>
      {drawing}
    </svg>
  )
}
