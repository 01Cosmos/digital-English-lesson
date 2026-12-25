import { RotateCcw } from 'lucide-react'
import { useState } from 'react'
import { LessonLayout } from '../components/layout/LessonLayout'
import { DialoguePreview } from '../components/video/DialoguePreview'
import { VideoPlayer } from '../components/video/VideoPlayer'
import { Button } from '../components/ui/Button'
import { pages } from '../data/lesson'
import { video } from '../data/video'
import { isAnswered, isCorrectAnswer } from '../lib/questions'
import { videoQuestions } from '../lib/videoQuestions'
import { useLesson } from '../state/LessonContext'

export function VideoPage() {
  const { state, update } = useLesson()
  const { answers } = state.video
  const [playerKey, setPlayerKey] = useState(0)

  const allAnswers = { ...state.quiz.answers, ...answers }
  const answered = videoQuestions.filter(({ id }) => isAnswered(allAnswers[id]))
  const correct = answered.filter((question) => isCorrectAnswer(question, allAnswers[question.id]))
  const canShowCorrect = state.quiz.submitted || answered.every(({ id }) => answers[id] !== undefined)

  const answer = (questionId: string, value: string) =>
    update('video', (current) => ({ answers: { ...current.answers, [questionId]: value } }))

  const startAgain = () => {
    update('video', () => ({ answers: {} }))
    setPlayerKey((key) => key + 1)
  }

  return (
    <LessonLayout
      page={pages.video}
      title={video.title}
      actions={
        <>
          <p className="text-center text-ink-soft">
            Video questions: {answered.length} of {videoQuestions.length} answered
            {answered.length > 0 && canShowCorrect && `, ${correct.length} correct`}
          </p>
          {Object.keys(answers).length > 0 && (
            <Button variant="secondary" onClick={startAgain}>
              Watch again with questions <RotateCcw className="size-5" aria-hidden />
            </Button>
          )}
        </>
      }
    >
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-6">
        <VideoPlayer
          key={playerKey}
          answers={answers}
          onAnswer={answer}
          onRetry={() => setPlayerKey((key) => key + 1)}
        />
        <DialoguePreview />
      </div>
    </LessonLayout>
  )
}
