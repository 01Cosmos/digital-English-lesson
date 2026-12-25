import { ArrowRight, RotateCcw } from 'lucide-react'
import { Link, useNavigate } from 'react-router'
import { PageShell } from '../components/layout/PageShell'
import { Button } from '../components/ui/Button'
import { ProgressBar } from '../components/ui/ProgressBar'
import { lesson, pages } from '../data/lesson'
import { matchingPairs } from '../data/matching'
import { questions } from '../data/quiz'
import { unjumbleSentences } from '../data/unjumble'
import { usePageSetup } from '../hooks/usePageSetup'
import { CapLogo } from '../illustrations/CapLogo'
import { useLesson } from '../state/LessonContext'

export function CompletePage() {
  usePageSetup('Lesson complete')
  const navigate = useNavigate()
  const { state, restart } = useLesson()

  const results = [
    { label: 'Matching game', score: state.matching.score, total: matchingPairs.length, path: pages.matching.path },
    { label: 'Video quiz', score: state.quiz.score, total: questions.length, path: pages.quiz.path },
    { label: 'Unjumble game', score: state.unjumble.score, total: unjumbleSentences.length, path: pages.unjumble.path },
  ]

  const handleRestart = () => {
    restart()
    void navigate(pages.welcome.path)
  }

  return (
    <PageShell>
      <main className="mx-auto flex w-full max-w-4xl flex-1 animate-fade flex-col items-center justify-center pb-12 text-center">
        <CapLogo className="w-28" />
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight lg:text-5xl">Lesson complete!</h1>
        <p className="mt-3 text-lg text-ink-soft">
          You finished {lesson.lessonLabel}: {lesson.title}. Here are your scores.
        </p>
        <ul className="mt-8 grid w-full gap-4 sm:grid-cols-3">
          {results.map(({ label, score, total, path }) => (
            <li key={label} className="rounded-2xl border-2 border-line bg-white p-5 shadow-card">
              <h2 className="text-lg font-semibold">{label}</h2>
              {score === null ? (
                <>
                  <p className="mt-3 text-ink-soft">Not finished yet</p>
                  <Link
                    to={path}
                    aria-label={`Go to the ${label.toLowerCase()}`}
                    className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-full px-3 font-semibold text-brand-dark underline underline-offset-4"
                  >
                    Go to the exercise <ArrowRight className="size-5" aria-hidden />
                  </Link>
                </>
              ) : (
                <>
                  <p className="my-3 text-4xl font-bold">
                    {score} / {total}
                  </p>
                  <ProgressBar value={score} max={total} label={`${label} score`} />
                </>
              )}
            </li>
          ))}
        </ul>
        <Button onClick={handleRestart} className="mt-8 px-10">
          Restart lesson <RotateCcw className="size-5" aria-hidden />
        </Button>
      </main>
    </PageShell>
  )
}
