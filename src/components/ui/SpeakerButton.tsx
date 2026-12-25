import { AudioLines, Volume2, VolumeX } from 'lucide-react'
import { useSpeech } from '../../hooks/useSpeech'

interface SpeakerButtonProps {
  text: string
  audioSrc?: string
  size?: 'small' | 'medium'
  className?: string
}

const sizes = {
  small: 'size-11 [&_svg]:size-5 lg:size-9 lg:[&_svg]:size-4.5',
  medium: 'size-11 [&_svg]:size-5.5',
}

export function SpeakerButton({ text, audioSrc, size = 'medium', className = '' }: SpeakerButtonProps) {
  const { isPlaying, isAvailable, toggle } = useSpeech(text, audioSrc)
  const Icon = !isAvailable ? VolumeX : isPlaying ? AudioLines : Volume2

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={!isAvailable}
      aria-label={isPlaying ? `Stop: ${text}` : `Listen: ${text}`}
      title={isAvailable ? undefined : 'Your browser cannot read text aloud.'}
      className={`inline-flex shrink-0 items-center justify-center rounded-full text-white shadow-card transition disabled:cursor-not-allowed disabled:bg-field ${sizes[size]} ${
        isPlaying ? 'bg-brand-dark ring-4 ring-lavender-400 [&_svg]:animate-pulse' : 'bg-brand-light hover:bg-brand-dark'
      } ${className}`}
    >
      <Icon aria-hidden />
    </button>
  )
}
