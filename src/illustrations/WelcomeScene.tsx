import { Face, Neck } from './Face'
import { c } from './palette'
import type { IllustrationProps } from './types'

const GROUND = 460
const STRIPES = 8

function Awning() {
  const top = { left: 142, width: 356 }
  const bottom = { left: 118, width: 404 }
  const topStep = top.width / STRIPES
  const bottomStep = bottom.width / STRIPES
  return (
    <>
      {Array.from({ length: STRIPES }, (_, i) => {
        const x1 = top.left + i * topStep
        const x2 = bottom.left + i * bottomStep
        const isRed = i % 2 === 0
        return (
          <g key={i}>
            <path
              d={`M${x1} 112h${topStep}L${x2 + bottomStep} 178h${-bottomStep}Z`}
              fill={isRed ? c.red : '#fff3f1'}
            />
            <path
              d={`M${x2} 178h${bottomStep}v8a${bottomStep / 2} 20 0 0 1${-bottomStep} 0Z`}
              fill={isRed ? '#cf3f4f' : '#f6dcd9'}
            />
          </g>
        )
      })}
    </>
  )
}

function Leaves({ x, colors, scale = 1 }: { x: number; colors: [string, string]; scale?: number }) {
  return (
    <g transform={`translate(${x} ${GROUND}) scale(${scale})`}>
      {[-62, -34, 34, 62, 0].map((angle, i) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <path d="M0 0C-22-30-18-76 0-104 18-76 22-30 0 0Z" fill={colors[i % 2]} />
          <path d="M0-8V-84" stroke={colors[(i + 1) % 2]} strokeWidth="2.500" strokeLinecap="round" />
        </g>
      ))}
    </g>
  )
}

function Building() {
  return (
    <>
      <rect x="140" y="150" width="360" height={GROUND - 150} fill="#f0dbd8" />
      <rect x="140" y="150" width="16" height={GROUND - 150} fill="#dfc1c2" />
      <rect x="484" y="150" width="16" height={GROUND - 150} fill="#dfc1c2" />
      <rect x="140" y="178" width="360" height="34" fill="#c9a5ad" opacity="0.45" />
      <rect x="168" y="216" width="170" height="140" rx="6" fill="#5c64ab" />
      <rect x="177" y="225" width="152" height="122" rx="3" fill={c.glass} />
      <path d="M253 225v122" stroke="#5c64ab" strokeWidth="7" />
      <rect x="362" y="214" width="112" height={GROUND - 214} rx="6" fill="#4b528f" />
      <rect x="371" y="223" width="94" height={GROUND - 223} fill="#7780c6" />
      <rect x="380" y="233" width="35" height="106" rx="3" fill="#a9ccf6" />
      <rect x="421" y="233" width="35" height="106" rx="3" fill="#a9ccf6" />
      <path d="M385 290 410 252M385 308 402 282M426 290 451 252M426 308 443 282" stroke="#d9eafd" strokeWidth="5" strokeLinecap="round" />
      <rect x="380" y="354" width="35" height="86" rx="3" fill="#656db5" />
      <rect x="421" y="354" width="35" height="86" rx="3" fill="#656db5" />
      <rect x="452" y="346" width="6" height="30" rx="3" fill={c.yellow} />
      <Awning />
      <path d="M236 96v20M404 96v20" stroke="#4a2a2e" strokeWidth="7" />
      <rect x="196" y="50" width="248" height="52" rx="12" fill="#4a2a2e" />
      <rect x="196" y="48" width="248" height="49" rx="12" fill="#6a4040" />
      <text
        x="320"
        y="83"
        textAnchor="middle"
        textLength="208"
        lengthAdjust="spacingAndGlyphs"
        fontSize="30"
        fontWeight="700"
        fill="#fbdcb4"
      >
        RESTAURANT
      </text>
    </>
  )
}

function WorriedWoman() {
  return (
    <g transform="translate(232 252) scale(1.55)">
      <path d="M0-62C-48-62-56-22-52 18-50 58-66 92-62 135H62C66 92 50 58 52 18 56-22 48-62 0-62Z" fill={c.hairDark} />
      <Neck />
      <path d="M-20 58C-50 62-66 74-70 100L-76 135H72L66 98C62 74 48 62 20 58Q0 80-20 58Z" fill={c.pink} />
      <path d="M-20 58Q0 80 20 58" fill="none" stroke={c.pinkDark} strokeWidth="3.500" strokeLinecap="round" />
      <path d="M-50 104-47 135" stroke={c.pinkDark} strokeWidth="2.500" strokeLinecap="round" />
      <path d="M60 104 82 122 108 84" fill="none" stroke={c.skinShade} strokeWidth="19" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M60 102 82 120 108 82" fill="none" stroke={c.skin} strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M44 66C62 68 74 84 80 100L62 122C52 112 46 100 44 84Z" fill={c.pink} />
      <path d="M80 100 62 122" stroke={c.pinkDark} strokeWidth="3" strokeLinecap="round" />
      <g transform="translate(112 76) rotate(-12)" stroke={c.skin} strokeLinecap="round">
        <path d="M-4 0-7-15" strokeWidth="7" />
        <path d="M4-3 25-13" strokeWidth="6" />
        <path d="M6 0 31-6" strokeWidth="6" />
        <path d="M6 4 31 2" strokeWidth="6" />
        <path d="M4 7 26 10" strokeWidth="6" />
        <ellipse cx="1" cy="2" rx="12" ry="9" fill={c.skin} stroke="none" />
        <path d="M-6 4Q2 10 12 5" fill="none" stroke={c.skinShade} strokeWidth="2" />
      </g>
      <Face mood="worried" look={5} lashes />
      <path d="M4-60C-46-64-54-20-46 20-40 6-40-12-28-24-14-34 0-38 6-50 12-36 28-28 35-14 40-4 41 8 45 20 54-22 46-58 4-60Z" fill={c.hairDark} />
      <path d="M-46 10C-54 44-68 78-60 116-44 108-36 70-40 26ZM45 10C52 40 60 66 54 96 42 88 37 60 41 26Z" fill={c.hairDark} />
      <path d="M-34-36Q-22-50-4-53M-55 98Q-56 74-47 48" fill="none" stroke={c.hairDarkLight} strokeWidth="3.500" strokeLinecap="round" />
    </g>
  )
}

export function WelcomeScene({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="-22 0 612 470"
      className={className}
      role="img"
      aria-label="A worried young woman in front of a restaurant"
    >
      <path
        d="M66 268C20 210 40 130 128 128 214 126 236 14 372 14 486 14 556 96 532 214 520 282 566 352 544 460H62C8 412 96 330 66 268Z"
        fill={c.lavender}
      />
      <Leaves x={74} colors={['#a78fe6', '#8f75d8']} scale={1.1} />
      <Building />
      <Leaves x={318} colors={['#7fae6f', '#5f9360']} scale={0.62} />
      <Leaves x={508} colors={[c.green, c.greenDark]} scale={0.95} />
      <path d={`M478 424h60l-7 ${GROUND - 424}h-46z`} fill={c.brown} />
      <rect x="473" y="416" width="70" height="13" rx="4" fill={c.brownLight} />
      <WorriedWoman />
      <path d={`M10 ${GROUND}H552`} stroke={c.purpleLight} strokeWidth="5" strokeLinecap="round" />
      <path d="M124 178 158 220 96 206Z" fill={c.white} />
      <circle cx="92" cy="160" r="52" fill={c.white} />
      <path d="M83 128q0-8 9-8t9 8l-4 42q-1 5-5 5t-5-5z" fill={c.red} />
      <circle cx="92" cy="190" r="7.500" fill={c.red} />
    </svg>
  )
}
