import { useDndMonitor } from '@dnd-kit/core'
import { getEventCoordinates } from '@dnd-kit/utilities'
import { useEffect, useState, type RefObject } from 'react'
import type { MatchingState } from '../../state/lessonState'
import { endpointKey, isEndpoint } from './endpoint'

interface Point {
  x: number
  y: number
}

interface ConnectionLinesProps {
  boardRef: RefObject<HTMLDivElement | null>
  state: MatchingState
}

function measureDots(board: HTMLElement): Record<string, Point> {
  const origin = board.getBoundingClientRect()
  const points: Record<string, Point> = {}
  for (const dot of board.querySelectorAll<HTMLElement>('[data-dot]')) {
    const rect = dot.getBoundingClientRect()
    if (dot.dataset.dot) {
      points[dot.dataset.dot] = {
        x: rect.left + rect.width / 2 - origin.left,
        y: rect.top + rect.height / 2 - origin.top,
      }
    }
  }
  return points
}

const curve = (from: Point, to: Point) => {
  const bend = (to.x - from.x) * 0.45
  return `M${from.x},${from.y} C${from.x + bend},${from.y} ${to.x - bend},${to.y} ${to.x},${to.y}`
}

const lineStyles = {
  open: { stroke: 'var(--color-brand-light)' },
  right: { stroke: 'var(--color-correct)' },
  wrong: { stroke: 'var(--color-wrong)', strokeDasharray: '9 7' },
}

export function ConnectionLines({ boardRef, state }: ConnectionLinesProps) {
  const [dots, setDots] = useState<Record<string, Point>>({})
  const [dragLine, setDragLine] = useState<{ key: string; start: Point; end: Point } | null>(null)
  const { cardOrder } = state

  useEffect(() => {
    const board = boardRef.current
    if (!board) return
    const observer = new ResizeObserver(() => setDots(measureDots(board)))
    observer.observe(board)
    board.querySelectorAll('li').forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [boardRef, cardOrder])

  useDndMonitor({
    onDragStart({ active, activatorEvent }) {
      const board = boardRef.current
      const pointer = getEventCoordinates(activatorEvent)
      const endpoint = active.data.current
      if (!board || !pointer || !isEndpoint(endpoint)) return
      const origin = board.getBoundingClientRect()
      const start = { x: pointer.x - origin.left, y: pointer.y - origin.top }
      setDragLine({ key: endpointKey(endpoint), start, end: start })
    },
    onDragMove({ delta }) {
      setDragLine((line) =>
        line && { ...line, end: { x: line.start.x + delta.x, y: line.start.y + delta.y } },
      )
    },
    onDragEnd: () => setDragLine(null),
    onDragCancel: () => setDragLine(null),
  })

  const dragFrom = dragLine && dots[dragLine.key]

  return (
    <svg aria-hidden className="pointer-events-none absolute inset-0 z-10 hidden size-full overflow-visible lg:block">
      {Object.entries(state.pairs).map(([keywordId, cardId]) => {
        const from = dots[`keyword:${keywordId}`]
        const to = dots[`card:${cardId}`]
        if (!from || !to) return null
        const isOpen = !state.checked && !state.locked.includes(keywordId)
        const status = isOpen ? 'open' : keywordId === cardId ? 'right' : 'wrong'
        return (
          <path
            key={keywordId}
            data-line={status}
            d={curve(from, to)}
            fill="none"
            strokeWidth={4}
            strokeLinecap="round"
            {...lineStyles[status]}
          />
        )
      })}
      {dragLine && dragFrom && (
        <path
          d={curve(dragFrom, dragLine.end)}
          fill="none"
          strokeWidth={4}
          strokeLinecap="round"
          opacity={0.7}
          {...lineStyles.open}
        />
      )}
    </svg>
  )
}
