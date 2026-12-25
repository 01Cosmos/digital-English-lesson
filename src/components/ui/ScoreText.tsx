import { Star } from 'lucide-react'

interface ScoreTextProps {
  score: number
  total: number
}

export function ScoreText({ score, total }: ScoreTextProps) {
  const isPerfect = score === total
  return (
    <p className="flex animate-pop items-center gap-2 rounded-full bg-lavender-200 px-5 py-2.5 font-semibold">
      <Star className="size-5 fill-brand text-brand" aria-hidden />
      <span>
        Score: {score} / {total}
        {isPerfect && ' Perfect!'}
      </span>
    </p>
  )
}
