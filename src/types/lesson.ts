interface SpokenText {
  text: string
  audioSrc?: string
}

export interface LessonPage {
  path: string
  number: number
  pill?: string
  slideTitle?: string
  tabTitle: string
}

export type MatchingIconName = 'music' | 'dog' | 'smell' | 'parking' | 'laundry'

export interface MatchingPair {
  id: string
  keyword: string
  icon: MatchingIconName
  tenant: string
  neighbour: string
}

export interface DialogueLine {
  speaker: string
  text: string
}

interface QuestionBase {
  id: string
  prompt: string
  statement?: string
}

interface ChoiceQuestion extends QuestionBase {
  type: 'choice'
  options: { id: string; text: string }[]
  answer: string
}

interface TextQuestion extends QuestionBase {
  type: 'text'
  answers: [string, ...string[]]
}

interface TrueFalseQuestion extends QuestionBase {
  type: 'trueFalse'
  answer: boolean
}

export type Question = ChoiceQuestion | TextQuestion | TrueFalseQuestion

export interface VideoPause {
  at: number | 'end'
  questionIds: string[]
}

export type VocabularyIllustrationName =
  | 'undercooked'
  | 'dish'
  | 'kitchen'
  | 'chef'
  | 'patience'
  | 'offer'
  | 'freeDrink'
  | 'bill'
  | 'removeFromBill'
  | 'makeSure'

export interface VocabularyItem {
  id: string
  word: string
  meaning: string
  illustration: VocabularyIllustrationName
  audioSrc?: string
}

export type ApologyTone = 'pink' | 'purple' | 'orange'
export type CharacterName = 'waitress' | 'happyCustomer' | 'unhappyCustomer'

export interface ApologyColumnData {
  id: string
  title: string
  description: string
  tone: ApologyTone
  character: CharacterName
  bubble: SpokenText
  expressions: SpokenText[]
}

export interface UnjumbleSentence {
  id: string
  text: string
  audioSrc?: string
}
