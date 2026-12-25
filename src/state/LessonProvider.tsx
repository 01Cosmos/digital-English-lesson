import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { lesson } from '../data/lesson'
import { LessonContext, type LessonContextValue } from './LessonContext'
import { createLessonState, restoreLessonState, type LessonState } from './lessonState'
import { loadJson, saveJson } from './storage'

export function LessonProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<LessonState>(() => restoreLessonState(loadJson(lesson.storageKey)))

  useEffect(() => {
    saveJson(lesson.storageKey, state)
  }, [state])

  const update = useCallback<LessonContextValue['update']>((section, change) => {
    setState((current) => ({ ...current, [section]: change(current[section]) }))
  }, [])

  const restart = useCallback(() => setState(createLessonState()), [])

  const value = useMemo(() => ({ state, update, restart }), [state, update, restart])

  return <LessonContext value={value}>{children}</LessonContext>
}
