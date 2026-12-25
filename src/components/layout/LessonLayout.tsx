import type { ReactNode } from 'react'
import { usePageSetup } from '../../hooks/usePageSetup'
import type { LessonPage } from '../../types/lesson'
import { PageFooter } from './PageFooter'
import { PageShell } from './PageShell'

interface LessonLayoutProps {
  page: LessonPage
  slideSubtitle?: string
  title: ReactNode
  subtitle?: ReactNode
  actions?: ReactNode
  children: ReactNode
}

export function LessonLayout(props: LessonLayoutProps) {
  const { page, slideSubtitle, title, subtitle, actions, children } = props
  usePageSetup(page.tabTitle)

  return (
    <PageShell page={page}>
      <main className="flex flex-1 animate-fade flex-col pb-8 pt-1">
        {page.slideTitle && <p className="text-lg font-bold text-brand-dark">{page.slideTitle}</p>}
        {slideSubtitle && <p className="mb-1 font-semibold text-ink-soft">{slideSubtitle}</p>}
        <h1 className="text-2xl font-bold leading-tight tracking-tight lg:text-[1.9rem]">{title}</h1>
        {subtitle && <p className="mt-1.5 text-lg text-ink-soft">{subtitle}</p>}
        <div className="mt-5">{children}</div>
        <PageFooter page={page} actions={actions} />
      </main>
    </PageShell>
  )
}
