import type { Question } from '../types/lesson'

function normalizeAnswer(value: string): string {
  return value.trim().replace(/\s+/g, ' ').replace(/\s*\.$/, '').toLowerCase()
}

export function isAnswered(value = ''): boolean {
  return normalizeAnswer(value) !== ''
}

function getCorrectValue(question: Question): string {
  return question.type === 'text' ? question.answers[0] : String(question.answer)
}

export function isCorrectAnswer(question: Question, value = ''): boolean {
  if (question.type !== 'text') return value === getCorrectValue(question)
  return question.answers.some((answer) => normalizeAnswer(answer) === normalizeAnswer(value))
}

export function getOptions(question: Question): { value: string; label: string }[] {
  switch (question.type) {
    case 'choice':
      return question.options.map(({ id, text }) => ({ value: id, label: `${id}) ${text}` }))
    case 'trueFalse':
      return [
        { value: 'true', label: 'True' },
        { value: 'false', label: 'False' },
      ]
    case 'text':
      return []
  }
}

export function getCorrectAnswerText(question: Question): string {
  const correct = getCorrectValue(question)
  return getOptions(question).find(({ value }) => value === correct)?.label ?? correct
}
