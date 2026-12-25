import { ArrowRight, Flag } from 'lucide-react'
import type { ReactNode } from 'react'
import { completePath, pageOrder } from '../../data/lesson'
import type { LessonPage } from '../../types/lesson'
import { ButtonLink } from '../ui/ButtonLink'

export function PageFooter({ page, actions }: { page: LessonPage; actions?: ReactNode }) {
  const next = pageOrder.find(({ number }) => number === page.number + 1)

  return (
    <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-end">
      {actions}
      <ButtonLink to={next?.path ?? completePath}>
        {next ? 'Next' : 'Finish'}
        {next ? <ArrowRight className="size-5" aria-hidden /> : <Flag className="size-5" aria-hidden />}
      </ButtonLink>
    </div>
  )
}
