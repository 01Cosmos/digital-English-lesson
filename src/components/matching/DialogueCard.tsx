import type { MatchingPair } from '../../types/lesson'
import { ResultMark } from '../ui/ResultMark'
import { getItemStatus, type ItemStatus } from './itemStatus'
import { MatchBadge } from './MatchBadge'
import { useEndpoint } from './useEndpoint'

const statusStyles: Record<ItemStatus, string> = {
  correct: 'border-correct bg-correct-soft',
  wrong: 'border-wrong bg-wrong-soft',
  active: 'border-brand bg-white shadow-lift',
  target: 'border-dashed border-dot bg-white',
  idle: 'border-line bg-white hover:border-lavender-500',
}

interface DialogueCardProps {
  pair: MatchingPair
  connectedTo: { number: number; keyword: string } | null
  isSelected: boolean
  isTarget: boolean
  result: boolean | null
  onSelect: () => void
}

export function DialogueCard({ pair, connectedTo, isSelected, isTarget, result, onSelect }: DialogueCardProps) {
  const isChecked = result !== null
  const { setNodeRef, listeners, isDragging, isOver } = useEndpoint('card', pair.id, isChecked)

  const status = getItemStatus({ result, isTarget, isActive: isSelected || isDragging || isOver })

  return (
    <li className="relative">
      <button
        ref={setNodeRef}
        type="button"
        disabled={isChecked}
        aria-pressed={isSelected}
        onClick={onSelect}
        {...listeners}
        className={`flex w-full select-none items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left leading-snug shadow-card transition [-webkit-touch-callout:none] lg:px-7 ${statusStyles[status]}`}
      >
        <span className="min-w-0 flex-1">
          <span className="block">
            <strong className="font-semibold">Tenant:</strong> “{pair.tenant}”
          </span>
          <span className="mt-1.5 block">
            <strong className="font-semibold">Neighbour:</strong> “{pair.neighbour}”
          </span>
          {connectedTo && <span className="sr-only">Matched with {connectedTo.keyword}</span>}
          {result === false && (
            <span className="mt-1.5 block font-semibold">
              Correct answer: <span className="text-correct">{pair.keyword}</span>
            </span>
          )}
        </span>
        {connectedTo && <MatchBadge number={connectedTo.number} />}
        {isChecked && <ResultMark isCorrect={result} iconOnly />}
      </button>
      <span
        data-dot={`card:${pair.id}`}
        aria-hidden
        className="absolute -left-8 top-1/2 hidden size-3.5 -translate-y-1/2 rounded-full bg-dot lg:block"
      />
    </li>
  )
}
