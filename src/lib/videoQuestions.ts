import { questions } from '../data/quiz'
import { videoPauses } from '../data/videoPauses'
import type { Question } from '../types/lesson'

export const videoQuestions: Question[] = videoPauses.flatMap(({ questionIds }) =>
  questionIds.flatMap((id) => questions.find((question) => question.id === id) ?? []),
)

export function findDueQuestion(
  time: number,
  hasEnded: boolean,
  answers: Record<string, string>,
): Question | undefined {
  const dueIds = videoPauses
    .filter(({ at }) => hasEnded || (at !== 'end' && time >= at))
    .flatMap(({ questionIds }) => questionIds)
  return videoQuestions.find(({ id }) => dueIds.includes(id) && answers[id] === undefined)
}
