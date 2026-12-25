import { Maximize, Minimize, Play } from 'lucide-react'
import { useRef } from 'react'
import { video } from '../../data/video'
import { useFullscreen } from '../../hooks/useFullscreen'
import { useVideoQuestions } from '../../hooks/useVideoQuestions'
import { useYouTubePlayer } from '../../hooks/useYouTubePlayer'
import { DevVideoTime } from './DevVideoTime'
import { VideoError } from './VideoError'
import { VideoQuestionCard } from './VideoQuestionCard'

interface VideoPlayerProps {
  answers: Record<string, string>
  onAnswer: (questionId: string, value: string) => void
  onRetry: () => void
}

export function VideoPlayer({ answers, onAnswer, onRetry }: VideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const { hostRef, playerRef, status } = useYouTubePlayer(video.id, video.title)
  const fullscreen = useFullscreen(containerRef)
  const { question, needsTap, resume, continueVideo } = useVideoQuestions(
    playerRef,
    status === 'ready',
    answers,
  )

  return (
    <div>
      <div
        ref={containerRef}
        className={`relative grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-2xl shadow-lift ${status === 'error' ? 'bg-lavender-200' : 'bg-black'}`}
      >
        <div
          className={`relative col-start-1 row-start-1 w-full min-w-0 self-center ${fullscreen.isFullscreen ? 'h-dvh' : 'aspect-video'}`}
          inert={question !== null}
        >
          {status === 'loading' && (
            <p role="status" className="absolute inset-0 flex items-center justify-center text-white">
              Loading the video...
            </p>
          )}
          <div
            ref={hostRef}
            className={`absolute inset-0 ${fullscreen.isFullscreen ? '*:aspect-auto *:h-full' : ''}`}
          />
        </div>
        {status === 'error' && <VideoError videoId={video.id} onRetry={onRetry} />}
        {status === 'ready' && question && (
          <VideoQuestionCard
            key={question.id}
            question={question}
            answer={answers[question.id]}
            onAnswer={(value) => onAnswer(question.id, value)}
            onContinue={continueVideo}
          />
        )}
        {status === 'ready' && needsTap && (
          <button
            type="button"
            onClick={resume}
            className="absolute bottom-3 left-1/2 flex min-h-11 -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-brand-dark px-5 font-semibold text-white shadow-lift outline-white"
          >
            <Play className="size-5" aria-hidden /> Tap to continue
          </button>
        )}
        {fullscreen.isFullscreen && !question && (
          <button
            type="button"
            onClick={fullscreen.toggle}
            className="absolute right-4 top-16 flex min-h-11 items-center gap-2 rounded-full bg-ink/85 px-4 font-semibold text-white outline-white hover:bg-ink"
          >
            <Minimize className="size-5" aria-hidden /> Exit full screen
          </button>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
        {import.meta.env.DEV && status === 'ready' && <DevVideoTime playerRef={playerRef} />}
        {fullscreen.isSupported && status !== 'error' && (
          <button
            type="button"
            onClick={fullscreen.toggle}
            className="ml-auto flex min-h-11 items-center gap-2 rounded-full px-4 font-semibold text-brand-dark transition hover:bg-lavender-300"
          >
            <Maximize className="size-5" aria-hidden /> Full screen
          </button>
        )}
      </div>
    </div>
  )
}
