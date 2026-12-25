import type { Question } from '../types/lesson'

export const quizTitle = 'Video Quiz'

export const questions: Question[] = [
  {
    id: 'q1',
    type: 'choice',
    prompt: 'What was wrong with the pasta?',
    options: [
      { id: 'a', text: 'It was too spicy' },
      { id: 'b', text: 'It was cold' },
      { id: 'c', text: 'It was expensive' },
    ],
    answer: 'b',
  },
  {
    id: 'q2',
    type: 'choice',
    prompt: 'What did the waiter offer the customer?',
    options: [
      { id: 'a', text: 'A dessert' },
      { id: 'b', text: 'A free drink' },
      { id: 'c', text: 'Another table' },
    ],
    answer: 'b',
  },
  {
    id: 'q3',
    type: 'choice',
    prompt: 'What happened at the end?',
    options: [
      { id: 'a', text: 'The customer left angry' },
      { id: 'b', text: 'The food stayed cold' },
      { id: 'c', text: 'The restaurant removed the dish from the bill' },
    ],
    answer: 'c',
  },
  {
    id: 'q4',
    type: 'text',
    prompt: 'Complete:',
    statement: 'The chicken pasta was ______.',
    answers: ['cold'],
  },
  {
    id: 'q5',
    type: 'text',
    prompt: 'Complete:',
    statement: 'The waiter offered a free ______.',
    answers: ['drink'],
  },
  {
    id: 'q6',
    type: 'trueFalse',
    prompt: 'True or false:',
    statement: 'The customer asked for a different dish.',
    answer: false,
  },
  {
    id: 'q7',
    type: 'trueFalse',
    prompt: 'True or false:',
    statement: 'The waiter listened politely and solved the problem.',
    answer: true,
  },
]

export const leftColumnCount = 3
