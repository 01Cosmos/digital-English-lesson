import { MessageCircleMore } from 'lucide-react'
import { useState } from 'react'
import { dialogue, video } from '../../data/video'

export function DialoguePreview() {
  const [isOpen, setIsOpen] = useState(false)
  const lines = isOpen ? dialogue : dialogue.slice(0, video.previewLines)

  return (
    <section
      aria-labelledby="dialogue-title"
      className="relative rounded-2xl border border-line bg-lavender-200 shadow-card lg:min-h-80"
    >
      <div className="flex max-h-[32rem] flex-col p-5 lg:absolute lg:inset-0 lg:max-h-none lg:p-7">
        <h2 id="dialogue-title" className="flex items-center gap-4 text-xl font-bold">
          <MessageCircleMore className="size-9 shrink-0 fill-brand-light text-white" aria-hidden />
          {video.dialogueTitle}
        </h2>
        <div
          className={`mt-4 min-h-0 overflow-y-auto pr-2 ${isOpen ? 'flex-1' : ''}`}
          role="region"
          aria-label="Dialogue"
          tabIndex={0}
        >
          <dl className="space-y-4 text-base leading-snug xl:text-lg xl:leading-snug">
            {lines.map(({ speaker, text }) => (
              <div key={text} className="grid grid-cols-[6rem_1fr] gap-2 xl:grid-cols-[7rem_1fr]">
                <dt className="font-semibold">{speaker}:</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <button
          type="button"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
          className="mt-3 min-h-11 self-start rounded-full px-3 font-semibold text-brand-dark underline decoration-2 underline-offset-4 transition hover:bg-lavender-300"
        >
          {isOpen ? 'Show less' : '... and more!'}
        </button>
      </div>
    </section>
  )
}
