import { useState } from 'react'
import { VocabularyIllustration } from '../../illustrations/VocabularyIllustration'
import type { VocabularyItem } from '../../types/lesson'
import { SpeakerButton } from '../ui/SpeakerButton'

const face =
  'flip-face absolute inset-0 flex flex-col items-center rounded-3xl border-2 border-line p-3 text-center shadow-card transition-colors group-hover:border-lavender-500'

export function VocabularyCard({ item }: { item: VocabularyItem }) {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <li className="flip-scene relative h-62">
      <button
        type="button"
        onClick={() => setIsFlipped(!isFlipped)}
        className="group size-full rounded-3xl"
      >
        <span className={`flip-inner relative block size-full ${isFlipped ? 'transform-[rotateY(180deg)]' : ''}`}>
          <span aria-hidden={isFlipped} className={`${face} bg-white`}>
            <VocabularyIllustration name={item.illustration} className="h-28 w-full pr-5 sm:h-34" />
            <span className="flex flex-1 items-end pb-1 text-base xl:items-center xl:pb-0 font-semibold leading-tight sm:text-lg sm:leading-tight">
              {item.word}
            </span>
          </span>
          <span
            aria-hidden={!isFlipped}
            className={`${face} transform-[rotateY(180deg)] gap-1 bg-lavender-200`}
          >
            <VocabularyIllustration name={item.illustration} className="h-18 w-full shrink-0 sm:h-22" />
            <span className="font-bold leading-tight text-brand-dark">{item.word}</span>
            <span className="font-medium leading-tight sm:leading-snug">{item.meaning}</span>
          </span>
        </span>
      </button>
      <SpeakerButton
        text={item.word}
        audioSrc={item.audioSrc}
        className={`absolute right-2.5 ${isFlipped ? 'bottom-2.5' : 'bottom-16 xl:bottom-17'}`}
      />
    </li>
  )
}
