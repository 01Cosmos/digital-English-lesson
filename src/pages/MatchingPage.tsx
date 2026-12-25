import { Check } from 'lucide-react'
import { LessonLayout } from '../components/layout/LessonLayout'
import { MatchingGame } from '../components/matching/MatchingGame'
import { Button } from '../components/ui/Button'
import { ScoreText } from '../components/ui/ScoreText'
import { TryAgainButton } from '../components/ui/TryAgainButton'
import { pages } from '../data/lesson'
import { matchingActivity, matchingInstruction, matchingPairs, matchingTitle } from '../data/matching'
import { scoreMatching } from '../lib/matching'
import { useLesson } from '../state/LessonContext'

export function MatchingPage() {
  const { state, update } = useLesson()
  const { matching } = state
  const total = matchingPairs.length
  const score = scoreMatching(matching.pairs)
  const connected = Object.keys(matching.pairs).length

  const connect = (keywordId: string, cardId: string) =>
    update('matching', (current) => {
      const others = Object.entries(current.pairs).filter(([k, c]) => k !== keywordId && c !== cardId)
      return { ...current, pairs: { ...Object.fromEntries(others), [keywordId]: cardId } }
    })

  const disconnect = (keywordId: string) =>
    update('matching', (current) => ({
      ...current,
      pairs: Object.fromEntries(Object.entries(current.pairs).filter(([k]) => k !== keywordId)),
    }))

  const check = () =>
    update('matching', (current) => ({ ...current, checked: true, score: scoreMatching(current.pairs) }))

  const tryAgain = () =>
    update('matching', (current) => {
      const correct = Object.entries(current.pairs).filter(([k, c]) => k === c)
      return { ...current, checked: false, pairs: Object.fromEntries(correct), locked: correct.map(([k]) => k) }
    })

  return (
    <LessonLayout
      page={pages.matching}
      slideSubtitle={matchingActivity}
      title={matchingTitle.map((line) => (
        <span key={line} className="block">
          {line}{' '}
        </span>
      ))}
      subtitle={matchingInstruction}
      actions={
        <>
          <div role="status" className="text-center">
            {matching.checked ? (
              <ScoreText score={score} total={total} />
            ) : (
              <span className="text-ink-soft">
                {connected} of {total} matched
              </span>
            )}
          </div>
          {matching.checked && score < total && <TryAgainButton onClick={tryAgain} />}
          {!matching.checked && (
            <Button onClick={check} disabled={connected < total}>
              Check Answers <Check className="size-5" aria-hidden />
            </Button>
          )}
        </>
      }
    >
      <MatchingGame state={matching} onConnect={connect} onDisconnect={disconnect} />
    </LessonLayout>
  )
}
