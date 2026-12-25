import { useEffect } from 'react'
import { lesson } from '../data/lesson'
import { stopSpeech } from '../lib/speech'

export function usePageSetup(tabTitle: string) {
  useEffect(() => {
    document.title = `${tabTitle} | ${lesson.title} | ${lesson.school}`
    window.scrollTo(0, 0)
    return stopSpeech
  }, [tabTitle])
}
