import { c } from './palette'

type Mood = 'worried' | 'sorry' | 'happy' | 'unhappy' | 'proud'

interface FaceProps {
  mood: Mood
  look?: number
  lashes?: boolean
}

const brows: Record<Mood, [string, string]> = {
  worried: ['M-25-12Q-17-20-8-21', 'M25-12Q17-20 8-21'],
  sorry: ['M-24-14Q-16-20-8-19', 'M24-14Q16-20 8-19'],
  happy: ['M-24-15Q-16-22-8-17', 'M24-15Q16-22 8-17'],
  unhappy: ['M-25-17Q-16-18-7-12', 'M25-17Q16-18 7-12'],
  proud: ['M-24-15Q-16-20-8-16', 'M24-15Q16-20 8-16'],
}

function Mouth({ mood }: { mood: Mood }) {
  switch (mood) {
    case 'worried':
      return (
        <>
          <path d="M-9 29Q0 17 9 29Q0 33-9 29Z" fill={c.mouth} />
          <path d="M-5 29.500Q0 27 5 29.500Q0 31.500-5 29.500Z" fill={c.pink} />
        </>
      )
    case 'sorry':
      return <path d="M-8 25Q0 30 8 25" fill="none" stroke={c.mouth} strokeWidth="2.600" strokeLinecap="round" />
    case 'happy':
      return (
        <>
          <path d="M-12 21Q0 25 12 21Q9 35 0 35T-12 21Z" fill={c.mouth} />
          <path d="M-10.500 22Q0 25.500 10.500 22L9.500 26Q0 28.500-9.500 26Z" fill={c.white} />
        </>
      )
    case 'unhappy':
      return <path d="M-9 29Q0 21 9 28" fill="none" stroke={c.mouth} strokeWidth="2.600" strokeLinecap="round" />
    case 'proud':
      return <path d="M-7 27Q0 33 7 27Z" fill={c.mouth} />
  }
}

export function Face({ mood, look = 0, lashes = false }: FaceProps) {
  return (
    <>
      {[-1, 1].map((side) => (
        <g key={side}>
          <ellipse cx={side * 37} cy="4" rx="7" ry="9" fill={c.skin} />
          <ellipse cx={side * 37.500} cy="4.500" rx="3.200" ry="5" fill={c.skinShade} />
        </g>
      ))}
      <path d="M-37-12C-39-48 39-48 37-12 37 14 26 44 0 46-26 44-37 14-37-12Z" fill={c.skin} />
      <g transform={`translate(${look})`}>
        {[-1, 1].map((side) => (
          <g key={side}>
            <ellipse cx={side * 24} cy="14" rx="6.500" ry="4" fill={c.blush} opacity="0.55" />
            <ellipse cx={side * 15.500} cy="0" rx="4.400" ry="5.800" fill={c.feature} />
            <circle cx={side * 15.500 + 1.600} cy="-2.200" r="1.600" fill={c.white} />
            {lashes && (
              <path
                d={`M${side * 10} -5Q${side * 16} -9.500 ${side * 23} -4`}
                fill="none"
                stroke={c.feature}
                strokeWidth="2.200"
                strokeLinecap="round"
              />
            )}
          </g>
        ))}
        {brows[mood].map((d) => (
          <path key={d} d={d} fill="none" stroke={c.feature} strokeWidth="3" strokeLinecap="round" />
        ))}
        <path
          d="M1 4Q5 12 0 13.500"
          fill="none"
          stroke={c.skinShade}
          strokeWidth="2.600"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Mouth mood={mood} />
      </g>
    </>
  )
}

export function Neck() {
  return <path d="M-14 32H14V62Q0 78-14 62Z" fill={c.skinShade} />
}
