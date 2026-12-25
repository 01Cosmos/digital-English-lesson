import { PageShell } from '../components/layout/PageShell'
import { ButtonLink } from '../components/ui/ButtonLink'
import { pages } from '../data/lesson'
import { usePageSetup } from '../hooks/usePageSetup'

export function NotFoundPage() {
  usePageSetup('Page not found')

  return (
    <PageShell>
      <main className="flex flex-1 animate-fade flex-col items-center justify-center pb-16 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">Page not found</h1>
        <p className="mt-3 text-lg text-ink-soft">Sorry, this page does not exist.</p>
        <ButtonLink to={pages.welcome.path} className="mt-8 px-10">
          Back to the home page
        </ButtonLink>
      </main>
    </PageShell>
  )
}
