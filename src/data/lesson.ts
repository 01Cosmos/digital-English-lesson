import type { LessonPage } from '../types/lesson'

export const lesson = {
  school: 'Boston English Center',
  level: 'A2 Advanced',
  unit: 'UNIT 4: “COMMON COMPLAINTS”',
  lessonLabel: 'Lesson 2',
  title: 'Restaurant Complaints',
  storageKey: 'bec-lesson-restaurant-complaints',
}

export const pages = {
  welcome: { path: '/', number: 1, tabTitle: 'Welcome' },
  matching: { path: '/matching', number: 2, slideTitle: 'Practice 1', tabTitle: 'Neighbour Complaints' },
  video: { path: '/video', number: 3, pill: 'Video', tabTitle: 'Video' },
  quiz: { path: '/quiz', number: 4, tabTitle: 'Video Quiz' },
  vocabulary: { path: '/vocabulary', number: 5, tabTitle: 'New Vocabulary' },
  apologies: { path: '/apologies', number: 6, slideTitle: 'New Language', tabTitle: 'Apologies' },
  unjumble: { path: '/unjumble', number: 7, slideTitle: 'Practice 3', tabTitle: 'Unjumble' },
} satisfies Record<string, LessonPage>

export const pageOrder: LessonPage[] = Object.values(pages).sort((a, b) => a.number - b.number)

export const completePath = '/complete'
