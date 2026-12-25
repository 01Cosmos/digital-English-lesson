import { CircleAlert } from 'lucide-react'
import { getCorrectAnswerText, getOptions, isCorrectAnswer } from '../../lib/questions'
import type { Question } from '../../types/lesson'
import { ResultMark } from '../ui/ResultMark'

interface QuizQuestionProps {
  question: Question
  number: number
  value: string
  isSubmitted: boolean
  isMissing: boolean
  onChange: (value: string) => void
}

export function QuizQuestion({ question, number, value, isSubmitted, isMissing, onChange }: QuizQuestionProps) {
  const isCorrect = isCorrectAnswer(question, value)
  const noteId = `${question.id}-note`
  const statementId = `${question.id}-statement`
  const border = isSubmitted
    ? isCorrect
      ? 'border-correct'
      : 'border-wrong'
    : isMissing
      ? 'border-wrong border-dashed'
      : 'border-line'

  return (
    <fieldset
      id={question.id}
      disabled={isSubmitted}
      aria-describedby={isMissing || isSubmitted ? noteId : undefined}
      className={`relative min-w-0 rounded-2xl border-2 bg-white px-5 py-4 shadow-card lg:px-7 ${border}`}
    >
      <legend className={`float-left w-full text-lg font-semibold ${isSubmitted ? 'pr-24' : ''}`}>
        <span className="mr-2 inline-block">{number}.</span>
        {question.prompt}
        {question.statement && (
          <span id={statementId} className="block pl-6.5 text-base font-medium">
            {question.statement}
          </span>
        )}
      </legend>
      {isSubmitted && <ResultMark isCorrect={isCorrect} className="absolute right-5 top-4.5" />}

      <div className="clear-both pl-6.5 pt-1.5">
        {question.type === 'text' ? (
          <input
            type="text"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            aria-labelledby={statementId}
            aria-invalid={isMissing || undefined}
            placeholder="Type here..."
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            className="min-h-11 w-full rounded-lg border-2 border-line px-4 placeholder:text-ink-soft hover:border-lavender-500 disabled:bg-lavender-100"
          />
        ) : (
          <div className={question.type === 'trueFalse' ? 'flex flex-wrap gap-x-8' : 'grid'}>
            {getOptions(question).map((option) => (
              <label
                key={option.value}
                className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg lg:min-h-9 has-checked:font-semibold has-disabled:cursor-default"
              >
                <input
                  type="radio"
                  name={question.id}
                  value={option.value}
                  checked={value === option.value}
                  onChange={() => onChange(option.value)}
                  className="size-5 shrink-0 accent-brand"
                />
                {option.label}
              </label>
            ))}
          </div>
        )}
        {(isMissing || (isSubmitted && !isCorrect)) && (
          <p id={noteId} className="mt-2 flex items-center gap-2 font-semibold text-wrong lg:text-sm">
            {isMissing ? (
              <>
                <CircleAlert className="size-4.5 shrink-0" aria-hidden /> Please answer this question.
              </>
            ) : (
              <span className="text-ink">
                Correct answer: <span className="text-correct">{getCorrectAnswerText(question)}</span>
              </span>
            )}
          </p>
        )}
      </div>
    </fieldset>
  )
}
