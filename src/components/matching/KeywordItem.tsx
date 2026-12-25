import { X } from 'lucide-react'
import { MatchingIcon } from '../../illustrations/MatchingIcon'
import type { MatchingPair } from '../../types/lesson'
import { ResultMark } from '../ui/ResultMark'
import { getItemStatus, type ItemStatus } from './itemStatus'
import { MatchBadge } from './MatchBadge'
import { useEndpoint } from './useEndpoint'

const statusStyles: Record<ItemStatus, string> = {
  correct: 'border-correct',
  wrong: 'border-wrong',
  active: 'border-brand shadow-lift',
  target: 'border-dot border-dashed',
  idle: 'border-transparent hover:border-lavender-500',
}

interface KeywordItemProps {
  pair: MatchingPair
  number: number
  isSelected: boolean
  isTarget: boolean
  isConnected: boolean
  result: boolean | null
  onSelect: () => void
  onDisconnect: () => void
}

export function KeywordItem(props: KeywordItemProps) {
  const { pair, number, isSelected, isTarget, isConnected, result, onSelect, onDisconnect } = props
  const isChecked = result !== null
  const { setNodeRef, listeners, isDragging, isOver } = useEndpoint('keyword', pair.id, isChecked)

  const status = getItemStatus({ result, isTarget, isActive: isSelected || isDragging || isOver })

  return (
    <li className="relative lg:flex lg:flex-1">
      <button
        ref={setNodeRef}
        type="button"
        disabled={isChecked}
        aria-pressed={isSelected}
        onClick={onSelect}
        {...listeners}
        className={`flex min-h-11 w-full select-none items-center gap-1 rounded-xl border-2 bg-lavender-300 py-0.5 pl-1.5 text-left text-base font-medium leading-tight shadow-card transition [-webkit-touch-callout:none] sm:gap-2 sm:pl-3 lg:min-h-20 lg:gap-5 lg:rounded-3xl lg:px-7 lg:text-xl ${isConnected ? 'pr-9 lg:pr-12' : 'pr-1'} ${statusStyles[status]}`}
      >
        {isConnected && <MatchBadge number={number} className="max-sm:size-6" />}
        <MatchingIcon name={pair.icon} className={`w-5 shrink-0 sm:w-6 lg:block lg:w-11 ${isConnected ? 'hidden' : ''}`} />
        <span className="min-w-0 flex-1">{pair.keyword}</span>
      </button>

      {isConnected && !isChecked && (
        <button
          type="button"
          onClick={onDisconnect}
          aria-label={`Remove the match for ${pair.keyword}`}
          className="absolute right-0 top-1/2 flex h-11 w-9 -translate-y-1/2 items-center justify-center rounded-full text-ink-soft transition hover:bg-white hover:text-ink lg:right-3 lg:h-9"
        >
          <X className="size-5" aria-hidden />
        </button>
      )}
      {isChecked && (
        <ResultMark isCorrect={result} iconOnly className="absolute right-1.5 top-1/2 -translate-y-1/2 sm:right-2 lg:right-4" />
      )}
      <span
        data-dot={`keyword:${pair.id}`}
        aria-hidden
        className="absolute -right-8 top-1/2 hidden size-3.5 -translate-y-1/2 rounded-full bg-dot lg:block"
      />
    </li>
  )
}
