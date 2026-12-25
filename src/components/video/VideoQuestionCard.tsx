import { ArrowRight, Check } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { getCorrectAnswerText, getOptions, isAnswered, isCorrectAnswer } from '../../lib/questions'
import type { Question } from '../../types/lesson'
import { Button } from '../ui/Button'
import { ResultMark } from '../ui/ResultMark'

interface VideoQuestionCardProps {
  question: Question
  answer: string | undefined
  onAnswer: (value: string) => void
  onContinue: () => void
}

export function VideoQuestionCard({ question, answer, onAnswer, onContinue }: VideoQuestionCardProps) {
  const headingId = useId()
  const headingRef = useRef<HTMLHeadingElement>(null)
  const continueRef = useRef<HTMLButtonElement>(null)
  const [draft, setDraft] = useState('')
  const hasAnswer = answer !== undefined
  const isCorrect = isCorrectAnswer(question, answer)

  useEffect(() => {
    if (hasAnswer) continueRef.current?.focus()
    else headingRef.current?.focus()
  }, [hasAnswer])

  return (
    <div className="relative col-start-1 row-start-1 flex max-h-dvh overflow-y-auto bg-ink/75 p-3 sm:p-4">
      <section
        role="dialog"
        aria-labelledby={headingId}
        className="m-auto w-full max-w-lg animate-pop rounded-2xl bg-white p-4 shadow-lift sm:p-5"
      >
        <h2 id={headingId} ref={headingRef} tabIndex={-1} className="text-lg font-bold outline-none">
          {question.prompt}
          {question.statement && <span className="block font-medium">{question.statement}</span>}
        </h2>

        {question.type === 'text' ? (
          <form
            className="mt-3 flex gap-2"
            onSubmit={(event) => {
              event.preventDefault()
              if (isAnswered(draft)) onAnswer(draft)
            }}
          >
            <input
              value={answer ?? draft}
              onChange={(event) => setDraft(event.target.value)}
              disabled={hasAnswer}
              aria-labelledby={headingId}
              placeholder="Type here..."
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              className="min-h-12 w-full min-w-0 rounded-xl border-2 border-field px-4 placeholder:text-ink-soft disabled:bg-lavender-100"
            />
            {!hasAnswer && (
              <Button type="submit" disabled={!isAnswered(draft)}>
                Check <Check className="size-5" aria-hidden />
              </Button>
            )}
          </form>
        ) : (
          <div className={`mt-3 grid gap-2 ${question.type === 'trueFalse' ? 'grid-cols-2' : ''}`}>
            {getOptions(question).map(({ value, label }) => {
              const isChosen = answer === value
              const tone = !isChosen
                ? 'border-line enabled:hover:border-dot enabled:hover:bg-lavender-100'
                : isCorrect
                  ? 'border-correct bg-correct-soft'
                  : 'border-wrong bg-wrong-soft'
              return (
                <button
                  key={value}
                  type="button"
                  disabled={hasAnswer}
                  onClick={() => onAnswer(value)}
                  className={`flex min-h-11 items-center justify-between gap-2 rounded-xl border-2 px-4 py-1.5 text-left font-medium transition ${tone}`}
                >
                  {label}
                  {isChosen && <ResultMark isCorrect={isCorrect} iconOnly />}
                </button>
              )
            })}
          </div>
        )}

        <div role="status">
          {hasAnswer && (
            <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1">
              <ResultMark isCorrect={isCorrect} />
              {!isCorrect && (
                <span>
                  Correct answer: <strong>{getCorrectAnswerText(question)}</strong>
                </span>
              )}
            </p>
          )}
        </div>
        {hasAnswer && (
          <button
            ref={continueRef}
            type="button"
            onClick={onContinue}
            className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-linear-to-b from-brand-light to-brand-dark px-6 font-semibold text-white shadow-button hover:brightness-110"
          >
            Continue <ArrowRight className="size-5" aria-hidden />
          </button>
        )}
      </section>
    </div>
  )
}
