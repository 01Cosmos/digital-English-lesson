import { RotateCcw } from 'lucide-react'
import { Button } from './Button'

export function TryAgainButton({ onClick }: { onClick: () => void }) {
  return (
    <Button variant="secondary" onClick={onClick}>
      Try Again <RotateCcw className="size-5" aria-hidden />
    </Button>
  )
}
