import { ApologyColumn } from '../components/apologies/ApologyColumn'
import { LessonLayout } from '../components/layout/LessonLayout'
import { apologiesTitle, apologyColumns } from '../data/apologies'
import { pages } from '../data/lesson'

export function ApologiesPage() {
  return (
    <LessonLayout page={pages.apologies} title={apologiesTitle}>
      <div className="grid gap-5 lg:grid-cols-3">
        {apologyColumns.map((column) => (
          <ApologyColumn key={column.id} column={column} />
        ))}
      </div>
    </LessonLayout>
  )
}
