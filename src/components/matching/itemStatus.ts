export type ItemStatus = 'correct' | 'wrong' | 'active' | 'target' | 'idle'

interface StatusInput {
  result: boolean | null
  isActive: boolean
  isTarget: boolean
}

export function getItemStatus({ result, isActive, isTarget }: StatusInput): ItemStatus {
  if (result !== null) return result ? 'correct' : 'wrong'
  if (isActive) return 'active'
  return isTarget ? 'target' : 'idle'
}
