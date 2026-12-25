import { Check } from 'lucide-react'
import { useState } from 'react'
import { LessonLayout } from '../components/layout/LessonLayout'
import { QuizQuestion } from '../components/quiz/QuizQuestion'
import { Button } from '../components/ui/Button'
import { ScoreText } from '../components/ui/ScoreText'
import { TryAgainButton } from '../components/ui/TryAgainButton'
import { pages } from '../data/lesson'
import { leftColumnCount, questions, quizTitle } from '../data/quiz'
import { isAnswered, isCorrectAnswer } from '../lib/questions'
import { useLesson } from '../state/LessonContext'

const columns = [questions.slice(0, leftColumnCount), questions.slice(leftColumnCount)]

export function QuizPage() {
  const { state, update } = useLesson()
  const { quiz } = state
  const [showMissing, setShowMissing] = useState(false)

  const missing = questions.filter(({ id }) => !isAnswered(quiz.answers[id]))
  const score = questions.filter((question) => isCorrectAnswer(question, quiz.answers[question.id])).length

  const setAnswer = (id: string, value: string) =>
    update('quiz', (current) => ({ ...current, answers: { ...current.answers, [id]: value } }))

  const submit = () => {
    const firstMissing = missing[0]
    setShowMissing(firstMissing !== undefined)
    if (firstMissing) {
      document.getElementById(firstMissing.id)?.querySelector('input')?.focus()
      return
    }
    update('quiz', (current) => ({ ...current, submitted: true, score }))
  }

  const tryAgain = () => {
    setShowMissing(false)
    update('quiz', (current) => {
      const correct = questions.filter((question) => isCorrectAnswer(question, current.answers[question.id]))
      return {
        ...current,
        submitted: false,
        answers: Object.fromEntries(correct.map(({ id }) => [id, current.answers[id] ?? ''])),
      }
    })
  }

  return (
    <LessonLayout
      page={pages.quiz}
      title={quizTitle}
      actions={
        <>
          <div role="status" className="text-center">
            {quiz.submitted && <ScoreText score={score} total={questions.length} />}
            {showMissing && missing.length > 0 && (
              <span className="font-semibold text-wrong">
                {missing.length === 1 ? '1 question is' : `${missing.length} questions are`} still empty.
              </span>
            )}
          </div>
          {quiz.submitted && score < questions.length && <TryAgainButton onClick={tryAgain} />}
          {!quiz.submitted && (
            <Button onClick={submit}>
              Submit Quiz <Check className="size-5" aria-hidden />
            </Button>
          )}
        </>
      }
    >
      <div className="grid gap-4 lg:grid-cols-2 lg:gap-x-10">
        {columns.map((column, columnIndex) => (
          <div key={columnIndex} className="flex min-w-0 flex-col gap-4">
            {column.map((question, index) => (
              <QuizQuestion
                key={question.id}
                question={question}
                number={columnIndex * leftColumnCount + index + 1}
                value={quiz.answers[question.id] ?? ''}
                isSubmitted={quiz.submitted}
                isMissing={showMissing && missing.includes(question)}
                onChange={(value) => setAnswer(question.id, value)}
              />
            ))}
          </div>
        ))}
      </div>
    </LessonLayout>
  )
}
