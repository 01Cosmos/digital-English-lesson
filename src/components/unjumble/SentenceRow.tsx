import {
  DndContext,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  closestCenter,
  pointerWithin,
  useSensor,
  useSensors,
  type Announcements,
  type CollisionDetection,
  type DragEndEvent,
  type Modifier,
  type UniqueIdentifier,
} from '@dnd-kit/core'
import { SortableContext, arrayMove, arraySwap, rectSortingStrategy, sortableKeyboardCoordinates } from '@dnd-kit/sortable'
import { CircleAlert } from 'lucide-react'
import { useState } from 'react'
import { splitWords } from '../../lib/unjumble'
import type { UnjumbleSentence } from '../../types/lesson'
import { ResultMark } from '../ui/ResultMark'
import { SpeakerButton } from '../ui/SpeakerButton'
import { WordTile } from './WordTile'

interface SentenceRowProps {
  sentence: UnjumbleSentence
  number: number
  order: number[]
  result: boolean | undefined
  isUntouched: boolean
  onReorder: (order: number[]) => void
}

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)

const findTile: CollisionDetection = (args) => {
  const underPointer = pointerWithin(args)
  return underPointer.length > 0 ? underPointer : closestCenter(args)
}

const keepInRow: Modifier = ({ transform, draggingNodeRect, containerNodeRect }) => {
  if (!draggingNodeRect || !containerNodeRect) return transform
  return {
    ...transform,
    x: clamp(
      transform.x,
      containerNodeRect.left - draggingNodeRect.left,
      containerNodeRect.right - draggingNodeRect.right,
    ),
    y: clamp(
      transform.y,
      containerNodeRect.top - draggingNodeRect.top,
      containerNodeRect.bottom - draggingNodeRect.bottom,
    ),
  }
}

export function SentenceRow({ sentence, number, order, result, isUntouched, onReorder }: SentenceRowProps) {
  const words = splitWords(sentence)
  const [selected, setSelected] = useState<string | null>(null)
  const isChecked = result !== undefined
  const ids = order.map((wordIndex) => `word-${wordIndex}`)
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 4 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 180, tolerance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  const handleSelect = (id: string) => {
    if (selected && selected !== id) onReorder(arraySwap(order, ids.indexOf(selected), ids.indexOf(id)))
    setSelected(selected ? null : id)
  }

  const handleDragEnd = ({ active, over, delta, activatorEvent }: DragEndEvent) => {
    const isTap = !(activatorEvent instanceof KeyboardEvent) && Math.hypot(delta.x, delta.y) < 6
    if (isTap) {
      handleSelect(String(active.id))
      return
    }
    setSelected(null)
    if (!over || active.id === over.id) return
    onReorder(arrayMove(order, ids.indexOf(String(active.id)), ids.indexOf(String(over.id))))
  }

  const position = (id: UniqueIdentifier) => ids.indexOf(String(id)) + 1
  const word = (id: UniqueIdentifier) => words[order[position(id) - 1] ?? -1] ?? ''
  const announcements: Announcements = {
    onDragStart: ({ active }) => `Picked up "${word(active.id)}", position ${position(active.id)} of ${ids.length}.`,
    onDragOver: ({ active, over }) =>
      over ? `"${word(active.id)}" is now at position ${position(over.id)} of ${ids.length}.` : undefined,
    onDragEnd: ({ active, over }) =>
      over ? `"${word(active.id)}" was placed at position ${position(over.id)} of ${ids.length}.` : undefined,
    onDragCancel: ({ active }) => `"${word(active.id)}" went back to its place.`,
  }

  const tone = isChecked
    ? result
      ? 'border-correct bg-correct-soft'
      : 'border-wrong bg-wrong-soft'
    : isUntouched
      ? 'border-dashed border-wrong bg-row'
      : 'border-transparent bg-row'

  return (
    <li
      id={sentence.id}
      aria-label={`Sentence ${number}`}
      className={`grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-1 gap-y-1 rounded-2xl border-2 px-1.5 py-1.5 shadow-card sm:gap-x-3 sm:px-5 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:rounded-[1.75rem] ${tone}`}
    >
      <span aria-hidden className="w-4 text-sm font-bold text-brand-dark sm:w-6 sm:text-lg">
        {number}.
      </span>
      <DndContext
        sensors={sensors}
        collisionDetection={findTile}
        modifiers={[keepInRow]}
        onDragEnd={handleDragEnd}
        accessibility={{
          announcements,
          screenReaderInstructions: {
            draggable: 'Press space to pick up the word, use the arrow keys to move it, and press space again to drop it.',
          },
        }}
      >
        <SortableContext items={ids} strategy={rectSortingStrategy} disabled={isChecked}>
          <ol className="flex min-w-0 flex-wrap gap-1 sm:gap-2">
            {order.map((wordIndex) => (
              <WordTile
                key={wordIndex}
                id={`word-${wordIndex}`}
                word={words[wordIndex] ?? ''}
                disabled={isChecked}
                isSelected={!isChecked && selected === `word-${wordIndex}`}
                onSelect={() => handleSelect(`word-${wordIndex}`)}
              />
            ))}
          </ol>
        </SortableContext>
      </DndContext>
      {isChecked && (
        <div className="col-span-full flex min-h-9 items-center gap-3 px-1 lg:col-span-1 lg:min-h-11">
          <ResultMark isCorrect={result} />
          {result ? (
            <SpeakerButton text={sentence.text} audioSrc={sentence.audioSrc} size="small" />
          ) : (
            <p className="font-semibold leading-snug lg:text-sm">
              Correct answer: <span className="text-correct lg:block">{sentence.text}</span>
            </p>
          )}
        </div>
      )}
      {isUntouched && (
        <p className="col-span-full flex items-center gap-2 px-1 font-semibold text-wrong lg:text-sm">
          <CircleAlert className="size-4.5 shrink-0" aria-hidden /> Please put this sentence in order.
        </p>
      )}
    </li>
  )
}
