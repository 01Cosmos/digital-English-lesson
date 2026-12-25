import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical } from 'lucide-react'

interface WordTileProps {
  id: string
  word: string
  disabled: boolean
  isSelected: boolean
  onSelect: () => void
}

export function WordTile({ id, word, disabled, isSelected, onSelect }: WordTileProps) {
  const { setNodeRef, attributes, listeners, transform, transition, isDragging } = useSortable({ id, disabled })

  return (
    <li ref={setNodeRef} style={{ transform: CSS.Translate.toString(transform), transition }} className={isDragging ? 'relative z-10' : ''}>
      <button
        type="button"
        {...attributes}
        {...listeners}
        disabled={disabled}
        aria-pressed={isSelected}
        onClick={onSelect}
        className={`flex min-h-11 min-w-7.5 select-none items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border px-1 py-1 text-[clamp(0.8125rem,3.5vw,0.875rem)] font-medium transition-shadow [-webkit-touch-callout:none] sm:rounded-xl sm:border-2 sm:px-3 sm:text-base md:pl-1.5 lg:text-lg ${
          isDragging ? 'cursor-grabbing border-brand bg-white shadow-lift'
            : isSelected
              ? 'border-brand bg-lavender-300 shadow-lift'
              : 'border-line bg-white shadow-card'
        } ${disabled ? '' : 'cursor-grab! hover:border-dot'}`}
      >
        {!disabled && <GripVertical className="hidden size-4.5 text-brand md:block" aria-hidden />}
        <span className={disabled ? 'md:pl-1.5' : ''}>{word}</span>
      </button>
    </li>
  )
}
