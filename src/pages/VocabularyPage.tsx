import { LessonLayout } from '../components/layout/LessonLayout'
import { VocabularyCard } from '../components/vocabulary/VocabularyCard'
import { pages } from '../data/lesson'
import { vocabulary, vocabularyHint, vocabularyTitle } from '../data/vocabulary'

export function VocabularyPage() {
  return (
    <LessonLayout page={pages.vocabulary} title={vocabularyTitle} subtitle={vocabularyHint}>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5">
        {vocabulary.map((item) => (
          <VocabularyCard key={item.id} item={item} />
        ))}
      </ul>
    </LessonLayout>
  )
}
