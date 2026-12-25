import type { ReactNode } from 'react'
import type { VocabularyIllustrationName } from '../types/lesson'
import { Face } from './Face'
import { c } from './palette'
import type { IllustrationProps } from './types'

const billLines = [32, 42, 52]

function BillPaper({ children }: { children?: ReactNode }) {
  return (
    <>
      <path d="M32 8H88V90L81 84 74 90 67 84 60 90 53 84 46 90 39 84 32 90Z" fill={c.paper} stroke={c.line} strokeWidth="2.500" strokeLinejoin="round" />
      <path d="M46 20H74" stroke={c.purple} strokeWidth="5" strokeLinecap="round" />
      {billLines.map((y) => (
        <path key={y} d={`M40 ${y}H62M73 ${y}H80`} stroke={c.metal} strokeWidth="3.500" strokeLinecap="round" />
      ))}
      <path d="M40 61H80" stroke={c.line} strokeWidth="2" strokeDasharray="3 3" />
      <path d="M40 71H54M68 71H80" stroke={c.navy} strokeWidth="5" strokeLinecap="round" />
      {children}
    </>
  )
}

const drawings: Record<VocabularyIllustrationName, ReactNode> = {
  undercooked: (
    <>
      <path d="M12 60C8 36 34 18 64 20 92 22 112 36 110 56 108 76 84 74 68 80 46 90 16 84 12 60Z" fill="#5d2f2a" />
      <path d="M12 53C8 30 34 12 64 14 92 16 112 30 110 50 108 69 84 67 68 73 46 82 16 77 12 53Z" fill="#8b4a3a" />
      <path d="M20 52C18 34 38 20 64 22 88 23 104 34 102 48 100 61 80 60 65 65 46 72 22 70 20 52Z" fill="#f0707e" />
      <path d="M30 51C30 39 44 30 64 31 82 32 94 39 92 47 90 54 76 53 63 57 48 62 31 62 30 51Z" fill="#fa9aa2" />
      <path d="M44 47Q56 38 70 41M58 51Q70 45 82 46M40 55Q46 52 52 53" fill="none" stroke="#ffd0d2" strokeWidth="3" strokeLinecap="round" />
      <path d="M22 35Q34 21 52 18" fill="none" stroke="#ad6a52" strokeWidth="3.500" strokeLinecap="round" />
    </>
  ),
  dish: (
    <>
      <ellipse cx="60" cy="62" rx="54" ry="28" fill={c.shade} />
      <ellipse cx="60" cy="57" rx="54" ry="28" fill={c.white} stroke={c.line} strokeWidth="2" />
      <ellipse cx="60" cy="56" rx="38" ry="18" fill={c.paper} stroke={c.shade} strokeWidth="2" />
      <path d="M28 56C28 40 42 32 58 33 78 32 92 42 92 56 86 68 34 68 28 56Z" fill={c.yellow} />
      <path d="M34 54Q44 38 58 50T86 50M38 61Q52 46 64 58T84 58M46 42Q58 36 70 43" fill="none" stroke="#dd9e2d" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="50" cy="42" rx="12" ry="7" fill={c.brownLight} transform="rotate(-18 50 42)" />
      <ellipse cx="68" cy="46" rx="12" ry="7" fill="#c08050" transform="rotate(14 68 46)" />
      <circle cx="37" cy="54" r="6" fill={c.red} />
      <circle cx="82" cy="57" r="6" fill={c.red} />
      <path d="M57 34Q52 18 64 14 74 24 61 35ZM60 33Q70 20 80 26 78 38 62 37Z" fill={c.green} />
      <path d="M60 32 64 20M63 34 75 28" stroke={c.greenDark} strokeWidth="1.800" strokeLinecap="round" />
    </>
  ),
  kitchen: (
    <>
      <path d="M46 4H74L82 24H38Z" fill={c.purpleLight} />
      <rect x="34" y="22" width="52" height="7" rx="3" fill={c.purple} />
      <rect x="6" y="8" width="24" height="24" rx="4" fill={c.lavender} stroke={c.line} strokeWidth="2" />
      <rect x="90" y="8" width="24" height="24" rx="4" fill={c.lavender} stroke={c.line} strokeWidth="2" />
      <circle cx="25" cy="25" r="1.800" fill={c.purple} />
      <circle cx="95" cy="25" r="1.800" fill={c.purple} />
      <path d="M48 36Q45 33 48 30M55 36Q52 33 55 30" fill="none" stroke={c.line} strokeWidth="2.200" strokeLinecap="round" />
      <rect x="38" y="42" width="24" height="15" rx="3" fill={c.red} />
      <rect x="35" y="39" width="30" height="5" rx="2.500" fill={c.redDark} />
      <path d="M34 48H38M62 48H66" stroke={c.redDark} strokeWidth="3.500" strokeLinecap="round" />
      <path d="M70 50H88V54Q88 57 85 57H73Q70 57 70 54Z" fill={c.metalDark} />
      <path d="M88 51.500H100" stroke={c.navy} strokeWidth="3.500" strokeLinecap="round" />
      <rect x="4" y="57" width="112" height="6" rx="2" fill={c.brownLight} />
      <path d="M8 63H32V94H8ZM88 63H112V94H88Z" fill={c.lavender} stroke={c.line} strokeWidth="2" />
      <path d="M8 78H32M88 78H112" stroke={c.line} strokeWidth="2" />
      <path d="M17 71H23M17 86H23M97 71H103M97 86H103" stroke={c.purple} strokeWidth="2.500" strokeLinecap="round" />
      <rect x="32" y="63" width="56" height="31" fill={c.metal} />
      <circle cx="41" cy="68.500" r="2.600" fill={c.white} />
      <circle cx="50" cy="68.500" r="2.600" fill={c.white} />
      <circle cx="70" cy="68.500" r="2.600" fill={c.white} />
      <circle cx="79" cy="68.500" r="2.600" fill={c.white} />
      <rect x="38" y="74" width="44" height="16" rx="3" fill={c.navy} />
      <rect x="42" y="77" width="36" height="10" rx="2" fill={c.orange} />
    </>
  ),
  chef: (
    <g transform="translate(60 50) scale(0.57)">
      <path d="M-24 46C-52 50-66 60-70 88H70C66 60 52 50 24 46L0 58Z" fill={c.white} stroke={c.line} strokeWidth="3" />
      <path d="M0 58V88" stroke={c.line} strokeWidth="3" />
      <path d="M-14 72H-13M-14 83H-13M14 72H13M14 83H13" stroke={c.navy} strokeWidth="6" strokeLinecap="round" />
      <path d="M-24 40Q0 60 24 40L20 54Q0 68-20 54Z" fill={c.red} />
      <path d="M-40-20C-42 0-40 12-36 20L-28 4 28 4 36 20C40 12 42 0 40-20Z" fill={c.hairDark} />
      <Face mood="proud" />
      <path d="M0 17C-6 13-18 16-24 24-14 27-5 26 0 21 5 26 14 27 24 24 18 16 6 13 0 17Z" fill={c.hairDark} />
      <path d="M-36-28C-68-34-58-72-32-66-26-90 26-90 32-66 58-72 68-34 36-28Z" fill={c.white} stroke={c.line} strokeWidth="3" />
      <path d="M-37-38H37V-20Q0-28-37-20Z" fill={c.paper} stroke={c.line} strokeWidth="3" strokeLinejoin="round" />
      <path d="M-14-46V-60M14-46V-60" stroke={c.line} strokeWidth="3" strokeLinecap="round" />
    </g>
  ),
  patience: (
    <>
      <path d="M38 14H82C82 36 66 42 66 50S82 64 82 86H38C38 64 54 58 54 50S38 36 38 14Z" fill={c.glass} stroke={c.line} strokeWidth="2.500" />
      <path d="M43 28H77C74 38 63 43 60 50 57 43 46 38 43 28Z" fill={c.orange} />
      <path d="M60 48V74" stroke={c.orange} strokeWidth="2.800" />
      <path d="M41 86C42 76 54 74 60 68 66 74 78 76 79 86Z" fill={c.orange} />
      <path d="M46 20Q46 26 49 32" fill="none" stroke={c.white} strokeWidth="3.500" strokeLinecap="round" />
      <rect x="30" y="6" width="60" height="10" rx="4" fill={c.brown} />
      <rect x="30" y="84" width="60" height="10" rx="4" fill={c.brown} />
      <path d="M36 9.500H72M36 87.500H72" stroke={c.brownLight} strokeWidth="2.500" strokeLinecap="round" />
    </>
  ),
  offer: (
    <>
      <rect x="40" y="24" width="50" height="38" rx="3" fill={c.orange} />
      <rect x="36" y="18" width="58" height="13" rx="3" fill="#f7b15c" />
      <rect x="60" y="18" width="10" height="44" fill={c.red} />
      <path d="M65 18C46 20 44 2 54 3 61 4 64 11 65 18 66 11 69 4 76 3 86 2 84 20 65 18Z" fill="none" stroke={c.red} strokeWidth="5" strokeLinejoin="round" />
      <path d="M2 66H20V94H2Z" fill={c.purple} />
      <rect x="18" y="64" width="8" height="31" rx="3" fill={c.lavender} />
      <path d="M26 68C38 60 48 64 58 68H74C82 68 82 78 74 78H58 76L98 67C106 63 112 71 105 77L82 91C76 94 70 94 64 93L26 90Z" fill={c.skin} />
      <path d="M54 78.500H74Q80 78 80 73" fill="none" stroke={c.skinShade} strokeWidth="2.800" strokeLinecap="round" />
    </>
  ),
  freeDrink: (
    <>
      <path d="M58 22 66 5 76 3.500" fill="none" stroke={c.red} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24 16H74L68 88Q67 94 61 94H37Q31 94 30 88Z" fill={c.glass} stroke={c.line} strokeWidth="2.500" />
      <path d="M27.500 32H70.500L66 86Q65.500 90 61 90H37Q32.500 90 32 86Z" fill={c.orange} />
      <ellipse cx="49" cy="32" rx="21.500" ry="4.500" fill="#f9bd6c" />
      <rect x="36" y="38" width="13" height="13" rx="3" fill={c.white} opacity="0.55" transform="rotate(-12 42 44)" />
      <rect x="50" y="46" width="12" height="12" rx="3" fill={c.white} opacity="0.45" transform="rotate(16 56 52)" />
      <path d="M34 48 37 80" stroke={c.white} strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      <path d="M69 34Q76 34 80 42" fill="none" stroke={c.navy} strokeWidth="2" />
      <g transform="rotate(10 92 56)">
        <path d="M74 48 82 40H114Q118 40 118 44V68Q118 72 114 72H82L74 64Z" fill={c.green} />
        <circle cx="81" cy="56" r="2.800" fill={c.white} />
        <text x="101" y="61" textAnchor="middle" fontSize="14" fontWeight="800" fill={c.white}>
          FREE
        </text>
      </g>
    </>
  ),
  bill: <BillPaper />,
  removeFromBill: (
    <BillPaper>
      <path d="M35 42H85" stroke={c.red} strokeWidth="4.500" strokeLinecap="round" />
      <circle cx="92" cy="42" r="12" fill={c.red} />
      <path d="M87.500 37.500 96.500 46.500M96.500 37.500 87.500 46.500" stroke={c.white} strokeWidth="3.500" strokeLinecap="round" />
    </BillPaper>
  ),
  makeSure: (
    <>
      <path d="M74 64 98 88" stroke={c.brown} strokeWidth="13" strokeLinecap="round" />
      <path d="M72 62 79 69" stroke={c.metalDark} strokeWidth="9" />
      <circle cx="52" cy="42" r="35" fill={c.metalDark} />
      <circle cx="52" cy="42" r="28" fill={c.glass} />
      <path d="M31 38Q34 24 47 20" fill="none" stroke={c.white} strokeWidth="4.500" strokeLinecap="round" />
      <path d="M39 44 49 54 67 33" fill="none" stroke={c.greenDark} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
}

export function VocabularyIllustration({ name, className }: IllustrationProps & { name: VocabularyIllustrationName }) {
  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden>
      {drawings[name]}
    </svg>
  )
}
