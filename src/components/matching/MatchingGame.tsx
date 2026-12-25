import {
  DndContext,
  DragOverlay,
  MouseSensor,
  TouchSensor,
  pointerWithin,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import { useRef, useState } from 'react'
import { matchingPairs } from '../../data/matching'
import type { MatchingState } from '../../state/lessonState'
import { ConnectionLines } from './ConnectionLines'
import { DialogueCard } from './DialogueCard'
import { KeywordItem } from './KeywordItem'
import { isEndpoint, type Endpoint } from './endpoint'

interface MatchingGameProps {
  state: MatchingState
  onConnect: (keywordId: string, cardId: string) => void
  onDisconnect: (keywordId: string) => void
}

export function MatchingGame({ state, onConnect, onDisconnect }: MatchingGameProps) {
  const boardRef = useRef<HTMLDivElement>(null)
  const [selected, setSelected] = useState<Endpoint | null>(null)
  const [dragged, setDragged] = useState<Endpoint | null>(null)
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 180, tolerance: 8 } }),
  )

  const connect = (a: Endpoint, b: Endpoint) => {
    const [keyword, card] = a.kind === 'keyword' ? [a, b] : [b, a]
    onConnect(keyword.id, card.id)
    setSelected(null)
  }

  const handleSelect = (endpoint: Endpoint) => {
    if (selected && selected.kind !== endpoint.kind) connect(selected, endpoint)
    else setSelected(selected?.id === endpoint.id ? null : endpoint)
  }

  const handleDragEnd = ({ active, over, delta }: DragEndEvent) => {
    const from = active.data.current
    const to = over?.data.current
    if (isEndpoint(from) && isEndpoint(to) && from.kind !== to.kind) connect(from, to)
    else if (isEndpoint(from) && Math.hypot(delta.x, delta.y) < 6) handleSelect(from)
    setDragged(null)
  }

  const isSelected = (kind: Endpoint['kind'], id: string) => selected?.kind === kind && selected.id === id
  const getResult = (keywordId: string): boolean | null => {
    if (!state.checked && !state.locked.includes(keywordId)) return null
    return state.pairs[keywordId] === keywordId
  }

  const draggedPair = dragged && matchingPairs.find(({ id }) => id === dragged.id)

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={pointerWithin}
      onDragStart={({ active }) => {
        const endpoint = active.data.current
        setDragged(isEndpoint(endpoint) ? endpoint : null)
      }}
      onDragEnd={handleDragEnd}
      onDragCancel={() => setDragged(null)}
    >
      <div
        ref={boardRef}
        className="relative grid gap-4 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-x-44"
      >
        <ul
          aria-label="Complaints"
          className="sticky top-0 z-20 -mx-4 grid grid-cols-2 gap-1.5 min-[480px]:grid-cols-3 bg-lavender-50 px-4 py-1.5 shadow-bar sm:-mx-6 sm:px-6 lg:static lg:mx-0 lg:flex lg:flex-col lg:gap-3 lg:bg-transparent lg:p-0 lg:shadow-none"
        >
          {matchingPairs.map((pair, index) => (
            <KeywordItem
              key={pair.id}
              pair={pair}
              number={index + 1}
              isSelected={isSelected('keyword', pair.id)}
              isTarget={selected?.kind === 'card' || dragged?.kind === 'card'}
              isConnected={state.pairs[pair.id] !== undefined}
              result={getResult(pair.id)}
              onSelect={() => handleSelect({ kind: 'keyword', id: pair.id })}
              onDisconnect={() => onDisconnect(pair.id)}
            />
          ))}
        </ul>

        <ul aria-label="Dialogues" className="flex flex-col gap-3">
          {state.cardOrder.map((cardId) => {
            const pair = matchingPairs.find(({ id }) => id === cardId)
            if (!pair) return null
            const keywordIndex = matchingPairs.findIndex(({ id }) => state.pairs[id] === cardId)
            const keyword = matchingPairs[keywordIndex]
            return (
              <DialogueCard
                key={cardId}
                pair={pair}
                connectedTo={keyword ? { number: keywordIndex + 1, keyword: keyword.keyword } : null}
                isSelected={isSelected('card', cardId)}
                isTarget={selected?.kind === 'keyword' || dragged?.kind === 'keyword'}
                result={keyword ? getResult(keyword.id) : null}
                onSelect={() => handleSelect({ kind: 'card', id: cardId })}
              />
            )
          })}
        </ul>

        <ConnectionLines boardRef={boardRef} state={state} />
      </div>

      <DragOverlay dropAnimation={null} className="lg:hidden">
        {draggedPair && (
          <span className="inline-block rounded-full bg-brand px-4 py-2 font-semibold text-white shadow-lift lg:hidden">
            {dragged.kind === 'keyword' ? draggedPair.keyword : 'Dialogue'}
          </span>
        )}
      </DragOverlay>
    </DndContext>
  )
}
