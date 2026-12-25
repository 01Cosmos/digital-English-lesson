import { useCallback, useId, useSyncExternalStore } from 'react'
import { getPlayingId, isSpeechSupported, playSpeech, stopSpeech, subscribeToSpeech } from '../lib/speech'

export function useSpeech(text: string, audioSrc?: string) {
  const id = useId()
  const isPlaying = useSyncExternalStore(subscribeToSpeech, () => getPlayingId() === id)

  const toggle = useCallback(() => {
    if (isPlaying) stopSpeech()
    else playSpeech(id, text, audioSrc)
  }, [audioSrc, id, isPlaying, text])

  return { isPlaying, toggle, isAvailable: isSpeechSupported || audioSrc !== undefined }
}
