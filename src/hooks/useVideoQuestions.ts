import { useEffect, useRef, useState, type RefObject } from 'react'
import { findDueQuestion } from '../lib/videoQuestions'
import { PlayerState, type YouTubePlayer } from '../lib/youtube'
import type { Question } from '../types/lesson'
import { exitVideoFullscreen } from './useFullscreen'

const CHECK_EVERY_MS = 100
const BLOCKED_AFTER_MS = 500

export function useVideoQuestions(
  playerRef: RefObject<YouTubePlayer | null>,
  isReady: boolean,
  answers: Record<string, string>,
) {
  const [question, setQuestion] = useState<Question | null>(null)
  const [needsTap, setNeedsTap] = useState(false)
  const resumedAtRef = useRef<number | null>(null)

  useEffect(() => {
    if (!isReady) return
    const timer = window.setInterval(() => {
      const player = playerRef.current
      if (!player) return
      const playerState = player.getPlayerState()
      const isPlaying = playerState === PlayerState.PLAYING || playerState === PlayerState.BUFFERING

      if (question) {
        if (isPlaying) player.pauseVideo()
        return
      }

      if (playerState === PlayerState.PLAYING) {
        resumedAtRef.current = null
        setNeedsTap(false)
      } else if (resumedAtRef.current !== null && Date.now() - resumedAtRef.current >= BLOCKED_AFTER_MS) {
        setNeedsTap(true)
      }

      const hasEnded = playerState === PlayerState.ENDED
      if (!isPlaying && !hasEnded && playerState !== PlayerState.PAUSED) return
      const due = findDueQuestion(player.getCurrentTime(), hasEnded, answers)
      if (!due) return
      if (!hasEnded) player.pauseVideo()
      exitVideoFullscreen()
      setQuestion(due)
    }, CHECK_EVERY_MS)
    return () => window.clearInterval(timer)
  }, [isReady, question, answers, playerRef])

  const resume = () => {
    playerRef.current?.playVideo()
    resumedAtRef.current = Date.now()
    setNeedsTap(false)
  }

  const continueVideo = () => {
    const player = playerRef.current
    if (!player) return
    const hasEnded = player.getPlayerState() === PlayerState.ENDED
    const next = findDueQuestion(player.getCurrentTime(), hasEnded, answers)
    setQuestion(next ?? null)
    if (!next && !hasEnded) resume()
  }

  return { question, needsTap: needsTap && !question, resume, continueVideo }
}
