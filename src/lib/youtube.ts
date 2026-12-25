export const PlayerState = { ENDED: 0, PLAYING: 1, PAUSED: 2, BUFFERING: 3 } as const

export interface YouTubePlayer {
  playVideo(): void
  pauseVideo(): void
  getCurrentTime(): number
  getPlayerState(): number
  destroy(): void
}

interface PlayerOptions {
  events: { onReady: () => void; onError: (event: { data: number }) => void }
}

interface YouTubeApi {
  Player: new (frame: HTMLIFrameElement, options: PlayerOptions) => YouTubePlayer
}

declare global {
  interface Window {
    YT?: YouTubeApi
    onYouTubeIframeAPIReady?: () => void
  }
}

const API_URL = 'https://www.youtube.com/iframe_api'
let apiPromise: Promise<YouTubeApi> | null = null

export function loadYouTubeApi(): Promise<YouTubeApi> {
  apiPromise ??= new Promise<YouTubeApi>((resolve, reject) => {
    const script = document.createElement('script')
    const fail = () => {
      apiPromise = null
      script.remove()
      reject(new Error('The YouTube player could not be loaded.'))
    }
    window.onYouTubeIframeAPIReady = () => {
      if (window.YT) resolve(window.YT)
      else fail()
    }
    script.src = API_URL
    script.async = true
    script.onerror = fail
    document.head.append(script)
  })
  return apiPromise
}

export function createVideoFrame(videoId: string, title: string): HTMLIFrameElement {
  const params = new URLSearchParams({
    playsinline: '1',
    rel: '0',
    enablejsapi: '1',
    origin: window.location.origin,
  })
  const frame = document.createElement('iframe')
  frame.title = title
  frame.allow = 'autoplay; encrypted-media; picture-in-picture'
  frame.allowFullscreen = true
  frame.referrerPolicy = 'strict-origin-when-cross-origin'
  frame.className = 'block aspect-video w-full border-0'
  frame.src = `https://www.youtube.com/embed/${videoId}?${params.toString()}`
  return frame
}

export const getWatchUrl = (videoId: string) => `https://www.youtube.com/watch?v=${videoId}`
