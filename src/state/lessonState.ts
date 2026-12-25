import { matchingPairs } from '../data/matching'
import { unjumbleSentences } from '../data/unjumble'
import { createCardOrder } from '../lib/matching'
import { createWordOrder, splitWords } from '../lib/unjumble'

export interface MatchingState {
  cardOrder: string[]
  pairs: Record<string, string>
  checked: boolean
  locked: string[]
  score: number | null
}

interface VideoState {
  answers: Record<string, string>
}

interface QuizState {
  answers: Record<string, string>
  submitted: boolean
  score: number | null
}

interface UnjumbleState {
  orders: Record<string, number[]>
  touched: Record<string, boolean>
  results: Record<string, boolean>
  score: number | null
}

export interface LessonState {
  matching: MatchingState
  video: VideoState
  quiz: QuizState
  unjumble: UnjumbleState
}

const createMatchingState = (): MatchingState => ({
  cardOrder: createCardOrder(),
  pairs: {},
  checked: false,
  locked: [],
  score: null,
})

const createQuizState = (): QuizState => ({
  answers: {},
  submitted: false,
  score: null,
})

const createUnjumbleState = (): UnjumbleState => ({
  orders: Object.fromEntries(unjumbleSentences.map((s) => [s.id, createWordOrder(s)])),
  touched: {},
  results: {},
  score: null,
})

export const createLessonState = (): LessonState => ({
  matching: createMatchingState(),
  video: { answers: {} },
  quiz: createQuizState(),
  unjumble: createUnjumbleState(),
})

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const isPermutation = (value: unknown, expected: readonly unknown[]): boolean =>
  Array.isArray(value) && value.length === expected.length && expected.every((item) => value.includes(item))

const isTextRecord = (value: unknown): boolean =>
  isRecord(value) && Object.values(value).every((entry) => typeof entry === 'string')

const isScore = (value: unknown): boolean => value === null || typeof value === 'number'

function isMatchingState(value: unknown): value is MatchingState {
  const pairIds = matchingPairs.map(({ id }) => id)
  return (
    isRecord(value) &&
    isPermutation(value.cardOrder, pairIds) &&
    isTextRecord(value.pairs) &&
    (value.locked === undefined || Array.isArray(value.locked)) &&
    isScore(value.score)
  )
}

function isVideoState(value: unknown): value is VideoState {
  return isRecord(value) && isTextRecord(value.answers)
}

function isQuizState(value: unknown): value is QuizState {
  return isRecord(value) && isTextRecord(value.answers) && isScore(value.score)
}

function isUnjumbleState(value: unknown): value is UnjumbleState {
  if (!isRecord(value) || !isRecord(value.results) || !isScore(value.score)) return false
  const { orders, touched } = value
  return (
    isRecord(orders) &&
    (touched === undefined || isRecord(touched)) &&
    unjumbleSentences.every((sentence) => isPermutation(orders[sentence.id], [...splitWords(sentence).keys()]))
  )
}

export function restoreLessonState(saved: unknown): LessonState {
  const fresh = createLessonState()
  if (!isRecord(saved)) return fresh
  return {
    matching: isMatchingState(saved.matching) ? { ...fresh.matching, ...saved.matching } : fresh.matching,
    video: isVideoState(saved.video) ? saved.video : fresh.video,
    quiz: isQuizState(saved.quiz) ? saved.quiz : fresh.quiz,
    unjumble: isUnjumbleState(saved.unjumble) ? { ...fresh.unjumble, ...saved.unjumble } : fresh.unjumble,
  }
}
