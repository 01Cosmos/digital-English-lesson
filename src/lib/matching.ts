import { matchingPairs } from '../data/matching'
import { shuffleUntil } from './shuffle'

export function createCardOrder(): string[] {
  const ids = matchingPairs.map((pair) => pair.id)
  return shuffleUntil(ids, (order) => order.every((id, index) => id !== ids[index]))
}

export function scoreMatching(pairs: Record<string, string>): number {
  return Object.entries(pairs).filter(([keywordId, cardId]) => keywordId === cardId).length
}
