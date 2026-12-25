import { useEffect, useRef, useState, type RefObject } from 'react'
import { createVideoFrame, loadYouTubeApi, type YouTubePlayer } from '../lib/youtube'

type PlayerStatus = 'loading' | 'visible' | 'ready' | 'error'

interface Result {
  hostRef: RefObject<HTMLDivElement | null>
  playerRef: RefObject<YouTubePlayer | null>
  status: PlayerStatus
}

export function useYouTubePlayer(videoId: string, title: string): Result {
  const hostRef = useRef<HTMLDivElement>(null)
  const playerRef = useRef<YouTubePlayer | null>(null)
  const [status, setStatus] = useState<PlayerStatus>('loading')

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    let isActive = true
    let player: YouTubePlayer | null = null

    const frame = createVideoFrame(videoId, title)
    frame.addEventListener('load', () => {
      if (isActive) setStatus((current) => (current === 'loading' ? 'visible' : current))
    })
    host.replaceChildren(frame)

    loadYouTubeApi()
      .then((api) => {
        if (!isActive) return
        player = new api.Player(frame, {
          events: {
            onReady: () => {
              if (!isActive) return
              playerRef.current = player
              setStatus('ready')
            },
            onError: ({ data }) => {
              console.error(`YouTube player error ${data} (video ${videoId})`)
              if (isActive) setStatus('error')
            },
          },
        })
      })
      .catch((error: unknown) => {
        console.warn('No questions in the video:', error)
      })

    return () => {
      isActive = false
      playerRef.current = null
      try {
        player?.destroy()
      } catch {
        frame.remove()
      }
      host.replaceChildren()
    }
  }, [videoId, title])

  return { hostRef, playerRef, status }
}
