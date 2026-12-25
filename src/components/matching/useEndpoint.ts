import { useDraggable, useDroppable } from '@dnd-kit/core'
import { endpointKey, type Endpoint } from './endpoint'

export function useEndpoint(kind: Endpoint['kind'], id: string, disabled: boolean) {
  const endpoint: Endpoint = { kind, id }
  const key = endpointKey(endpoint)
  const { setNodeRef: setDropRef, isOver, active } = useDroppable({ id: key, data: endpoint, disabled })
  const { setNodeRef: setDragRef, listeners, isDragging } = useDraggable({ id: key, data: endpoint, disabled })

  const setNodeRef = (node: HTMLElement | null) => {
    setDropRef(node)
    setDragRef(node)
  }

  return { setNodeRef, listeners, isDragging, isOver: isOver && active?.id !== key }
}
