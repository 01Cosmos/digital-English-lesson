import { ArrowRight } from 'lucide-react'
import { PageShell } from '../components/layout/PageShell'
import { ButtonLink } from '../components/ui/ButtonLink'
import { Pill } from '../components/ui/Pill'
import { lesson, pages } from '../data/lesson'
import { usePageSetup } from '../hooks/usePageSetup'
import { WelcomeScene } from '../illustrations/WelcomeScene'

export function WelcomePage() {
  usePageSetup(pages.welcome.tabTitle)

  return (
    <PageShell>
      <main className="grid flex-1 animate-fade items-center gap-8 pb-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:pl-20">
        <div className="flex flex-col items-start gap-4 lg:gap-5">
          <Pill className="text-lg lg:px-6 lg:text-2xl">{lesson.level}</Pill>
          <p className="max-w-md text-2xl font-bold leading-snug lg:text-4xl lg:leading-snug">{lesson.unit}</p>
          <Pill className="lg:text-xl">{lesson.lessonLabel}</Pill>
          <h1 className="text-[clamp(2rem,9vw,3.5rem)] font-extrabold leading-[1.1] tracking-tight md:text-[2.6rem] lg:text-6xl xl:text-7xl">
            {lesson.title}
          </h1>
          <ButtonLink to={pages.matching.path} className="mt-3 px-10 text-lg lg:min-h-16 lg:px-14 lg:text-xl">
            Start Lesson <ArrowRight className="size-6" aria-hidden />
          </ButtonLink>
        </div>
        <WelcomeScene className="mx-auto w-full max-w-md md:max-w-none" />
      </main>
    </PageShell>
  )
}
