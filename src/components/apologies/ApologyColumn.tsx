import { expressionsLabel } from '../../data/apologies'
import { Character } from '../../illustrations/Character'
import type { ApologyColumnData, ApologyTone } from '../../types/lesson'
import { SpeakerButton } from '../ui/SpeakerButton'

const tones: Record<ApologyTone, { top: string; bottom: string; pill: string; text: string; dot: string }> = {
  pink: {
    top: 'bg-blush-200',
    bottom: 'bg-blush-50',
    pill: 'bg-blush-400 text-blush-700',
    text: 'text-blush-700',
    dot: 'bg-blush-700',
  },
  purple: {
    top: 'bg-lavender-300',
    bottom: 'bg-lavender-100',
    pill: 'bg-lavender-400 text-brand-dark',
    text: 'text-brand-dark',
    dot: 'bg-brand-dark',
  },
  orange: {
    top: 'bg-peach-200',
    bottom: 'bg-peach-50',
    pill: 'bg-peach-400 text-peach-700',
    text: 'text-peach-700',
    dot: 'bg-peach-700',
  },
}

export function ApologyColumn({ column }: { column: ApologyColumnData }) {
  const tone = tones[column.tone]

  return (
    <section
      aria-labelledby={`${column.id}-title`}
      className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-line shadow-card md:grid md:grid-cols-2 lg:row-span-2 lg:grid-cols-1 lg:grid-rows-subgrid lg:gap-0"
    >
      <div className={`flex flex-col items-start px-4 pt-4 ${tone.top}`}>
        <h2
          id={`${column.id}-title`}
          className={`inline-block rounded-full px-5 py-1.5 text-lg font-bold ${tone.pill}`}
        >
          {column.title}
        </h2>
        <p className="mt-2 leading-snug">{column.description}</p>
        <div className="mt-auto flex w-full flex-col items-center pt-2 min-[400px]:flex-row min-[400px]:items-end">
          <Character name={column.character} className="w-44 max-w-full shrink-0 min-[400px]:-ml-2 min-[400px]:w-[46%] min-[400px]:max-w-48" />
          <div className="relative mb-4 w-full rounded-3xl bg-white p-4 text-center shadow-card min-[400px]:mb-14 min-[400px]:w-auto min-[400px]:flex-1">
            <span aria-hidden className="absolute -top-2 left-1/2 size-5 -translate-x-1/2 rotate-45 bg-white min-[400px]:-left-2 min-[400px]:bottom-6 min-[400px]:top-auto min-[400px]:translate-x-0 min-[400px]:-skew-x-12" />
            <p className="relative text-balance text-lg font-semibold leading-tight">{column.bubble.text}</p>
            <SpeakerButton {...column.bubble} size="small" className="relative mt-2" />
          </div>
        </div>
      </div>
      <div className={`flex-1 px-4 pb-4 pt-3 ${tone.bottom}`}>
        <h3 className={`text-lg font-semibold ${tone.text}`}>{expressionsLabel}</h3>
        <ul className="mt-1.5 space-y-1">
          {column.expressions.map((expression) => (
            <li key={expression.text} className="flex min-h-10 items-center gap-3">
              <span aria-hidden className={`size-2 shrink-0 rounded-full ${tone.dot}`} />
              <span className="min-w-0 flex-1 leading-snug">{expression.text}</span>
              <SpeakerButton {...expression} size="small" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
