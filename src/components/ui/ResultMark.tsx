import { CircleCheck, CircleX } from 'lucide-react'

interface ResultMarkProps {
  isCorrect: boolean
  iconOnly?: boolean
  className?: string
}

export function ResultMark({ isCorrect, iconOnly = false, className = '' }: ResultMarkProps) {
  const Icon = isCorrect ? CircleCheck : CircleX
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 font-bold lg:text-sm ${isCorrect ? 'text-correct' : 'text-wrong'} ${className}`}
    >
      <Icon className="size-5.5" aria-hidden />
      <span className={iconOnly ? 'sr-only' : ''}>{isCorrect ? 'Correct' : 'Wrong'}</span>
    </span>
  )
}
