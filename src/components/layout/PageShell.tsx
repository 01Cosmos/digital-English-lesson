import type { ReactNode } from 'react'
import type { LessonPage } from '../../types/lesson'
import { Background } from './Background'
import { Header } from './Header'

export function PageShell({ page, children }: { page?: LessonPage; children: ReactNode }) {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[82rem] flex-col px-4 sm:px-6 lg:px-10">
      <Background variant={page ? 'inner' : 'welcome'} />
      <Header page={page} />
      {children}
    </div>
  )
}
