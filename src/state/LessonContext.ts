import { createContext, use } from 'react'
import type { LessonState } from './lessonState'

export interface LessonContextValue {
  state: LessonState
  update: <K extends keyof LessonState>(section: K, change: (current: LessonState[K]) => LessonState[K]) => void
  restart: () => void
}

export const LessonContext = createContext<LessonContextValue | null>(null)

export function useLesson(): LessonContextValue {
  const value = use(LessonContext)
  if (!value) throw new Error('useLesson must be used inside LessonProvider')
  return value
}
