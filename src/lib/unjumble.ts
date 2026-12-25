import type { UnjumbleSentence } from '../types/lesson'
import { shuffleUntil } from './shuffle'

export function splitWords(sentence: UnjumbleSentence): string[] {
  return sentence.text.trim().split(/\s+/)
}

export function isCorrectOrder(sentence: UnjumbleSentence, order: readonly number[]): boolean {
  const words = splitWords(sentence)
  return order.length === words.length && order.every((wordIndex, i) => words[wordIndex] === words[i])
}

export function createWordOrder(sentence: UnjumbleSentence): number[] {
  const positions = splitWords(sentence).map((_, index) => index)
  return shuffleUntil(positions, (order) => !isCorrectOrder(sentence, order))
}
