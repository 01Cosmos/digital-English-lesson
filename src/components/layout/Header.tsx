import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import { lesson, pageOrder } from '../../data/lesson'
import { CapLogo } from '../../illustrations/CapLogo'
import { HomeIcon } from '../../illustrations/HomeIcon'
import type { LessonPage } from '../../types/lesson'
import { Pill } from '../ui/Pill'
import { ProgressBar } from '../ui/ProgressBar'

export function Header({ page }: { page?: LessonPage }) {
  const previous = page && pageOrder.find(({ number }) => number === page.number - 1)
  const total = pageOrder.length

  return (
    <header className="flex flex-wrap items-center gap-x-3 gap-y-3 sm:gap-x-5 py-4 md:py-5">
      <Link to="/" className="flex min-h-11 items-center gap-2 rounded-lg font-semibold min-[360px]:gap-3 min-[360px]:text-lg">
        <CapLogo className="w-11 shrink-0" />
        {lesson.school}
      </Link>

      {page && (
        <nav
          aria-label="Lesson progress"
          className="order-last flex w-full items-center gap-3 sm:gap-4 lg:order-none lg:ml-4 lg:w-auto lg:flex-1"
        >
          {previous && (
            <Link
              to={previous.path}
              aria-label="Previous page"
              className="flex size-11 shrink-0 items-center justify-center rounded-full bg-linear-to-b from-brand-light to-brand text-white transition hover:brightness-110"
            >
              <ArrowLeft className="size-6" aria-hidden />
            </Link>
          )}
          {page.pill && <Pill className="truncate sm:text-lg">{page.pill}</Pill>}
          <div className="ml-auto flex min-w-28 flex-1 items-center gap-3 sm:gap-4 lg:max-w-72">
            <ProgressBar value={page.number} max={total} label="Lesson progress" />
            <span className="shrink-0 whitespace-nowrap font-semibold sm:text-lg">
              {page.number} / {total}
            </span>
          </div>
        </nav>
      )}

      <Link
        to="/"
        aria-label="Home"
        className={`ml-auto flex size-11 shrink-0 items-center justify-center rounded-full transition hover:bg-lavender-300 ${page ? 'lg:ml-2' : ''}`}
      >
        <HomeIcon className="size-8" />
      </Link>
    </header>
  )
}
