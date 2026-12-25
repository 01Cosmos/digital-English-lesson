import { ExternalLink, VideoOff } from 'lucide-react'
import { getWatchUrl } from '../../lib/youtube'
import { TryAgainButton } from '../ui/TryAgainButton'
import { buttonStyles } from '../ui/buttonStyles'

export function VideoError({ videoId, onRetry }: { videoId: string; onRetry: () => void }) {
  return (
    <div
      role="alert"
      className="relative col-start-1 row-start-1 flex flex-col items-center justify-center gap-4 bg-lavender-200 p-6 text-center"
    >
      <VideoOff className="size-10 text-brand" aria-hidden />
      <div>
        <p className="text-xl font-bold">Sorry, the video is not loading.</p>
        <p className="mt-1 text-ink-soft">You can watch it on YouTube, then come back for the quiz.</p>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <a href={getWatchUrl(videoId)} target="_blank" rel="noopener" className={buttonStyles.primary}>
          Watch on YouTube <ExternalLink className="size-5" aria-hidden />
        </a>
        <TryAgainButton onClick={onRetry} />
      </div>
    </div>
  )
}
