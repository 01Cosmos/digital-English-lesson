import { useEffect, useState, type RefObject } from 'react'
import type { YouTubePlayer } from '../../lib/youtube'

export function DevVideoTime({ playerRef }: { playerRef: RefObject<YouTubePlayer | null> }) {
  const [time, setTime] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => setTime(playerRef.current?.getCurrentTime() ?? 0), 100)
    return () => window.clearInterval(timer)
  }, [playerRef])

  return (
    <p className="rounded-lg bg-ink px-3 py-1.5 font-mono text-sm text-white">
      Dev: video time {time.toFixed(1)} s
    </p>
  )
}
