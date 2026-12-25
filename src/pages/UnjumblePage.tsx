import { Check } from 'lucide-react'
import { useState } from 'react'
import { LessonLayout } from '../components/layout/LessonLayout'
import { SentenceRow } from '../components/unjumble/SentenceRow'
import { Button } from '../components/ui/Button'
import { ScoreText } from '../components/ui/ScoreText'
import { TryAgainButton } from '../components/ui/TryAgainButton'
import { pages } from '../data/lesson'
import { unjumbleHint, unjumbleInstruction, unjumbleSentences, unjumbleTitle } from '../data/unjumble'
import { createWordOrder, isCorrectOrder } from '../lib/unjumble'
import { useLesson } from '../state/LessonContext'

export function UnjumblePage() {
  const { state, update } = useLesson()
  const { unjumble } = state
  const [showUntouched, setShowUntouched] = useState(false)
  const total = unjumbleSentences.length
  const isChecked = Object.keys(unjumble.results).length === total
  const score = Object.values(unjumble.results).filter(Boolean).length

  const untouched = unjumbleSentences.filter(({ id }) => !unjumble.touched[id] && !unjumble.results[id])

  const reorder = (id: string, order: number[]) =>
    update('unjumble', (current) => ({
      ...current,
      orders: { ...current.orders, [id]: order },
      touched: { ...current.touched, [id]: true },
    }))

  const check = () => {
    const firstUntouched = untouched[0]
    setShowUntouched(firstUntouched !== undefined)
    if (firstUntouched) {
      document.getElementById(firstUntouched.id)?.querySelector('button')?.focus()
      return
    }
    update('unjumble', (current) => {
      const results = Object.fromEntries(
        unjumbleSentences.map((s) => [s.id, isCorrectOrder(s, current.orders[s.id] ?? [])]),
      )
      return { ...current, results, score: Object.values(results).filter(Boolean).length }
    })
  }

  const tryAgain = () =>
    update('unjumble', (current) => {
      const wrong = unjumbleSentences.filter(({ id }) => !current.results[id])
      return {
        ...current,
        orders: { ...current.orders, ...Object.fromEntries(wrong.map((s) => [s.id, createWordOrder(s)])) },
        touched: {},
        results: Object.fromEntries(Object.entries(current.results).filter(([, isCorrect]) => isCorrect)),
      }
    })

  return (
    <LessonLayout
      page={pages.unjumble}
      title={unjumbleTitle}
      subtitle={
        <>
          {unjumbleInstruction}
          <span className="block text-base">{unjumbleHint}</span>
        </>
      }
      actions={
        <>
          <div role="status" className="flex justify-center">
            {isChecked && <ScoreText score={score} total={total} />}
            {showUntouched && untouched.length > 0 && (
              <span className="font-semibold text-wrong">
                {untouched.length === 1 ? '1 sentence is' : `${untouched.length} sentences are`} still untouched.
              </span>
            )}
          </div>
          {!isChecked && (
            <Button onClick={check}>
              Check Order <Check className="size-5" aria-hidden />
            </Button>
          )}
          {isChecked && score < total && <TryAgainButton onClick={tryAgain} />}
        </>
      }
    >
      <ol className="flex flex-col gap-2.5">
        {unjumbleSentences.map((sentence, index) => (
          <SentenceRow
            key={sentence.id}
            sentence={sentence}
            number={index + 1}
            order={unjumble.orders[sentence.id] ?? []}
            result={unjumble.results[sentence.id]}
            isUntouched={showUntouched && untouched.includes(sentence)}
            onReorder={(order) => reorder(sentence.id, order)}
          />
        ))}
      </ol>
    </LessonLayout>
  )
}
