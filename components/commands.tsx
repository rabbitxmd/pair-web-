import { Crown, Terminal, Users } from 'lucide-react'
import { Reveal } from './reveal'
import { SectionTitle } from './section-title'
import { SITE } from '@/lib/site'

const CARDS = [
  { title: '300+ Commands', text: 'A huge command list for chats, tools and fun. Send the bot menu command to see them all.', icon: Terminal },
  { title: 'Group Commands', text: 'Many group commands and admin tools to manage and moderate your WhatsApp groups easily.', icon: Users },
  { title: 'Premium Commands', text: 'Extra premium commands for premium users. Message the owner on Telegram to get access.', icon: Crown },
]

export function Commands() {
  return (
    <section id="commands" aria-labelledby="commands-title" className="scroll-mt-4">
      <Reveal>
        <SectionTitle id="commands-title" title="Bot Commands" subtitle="300+ commands, group tools and premium features" />
      </Reveal>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {CARDS.map(({ title, text, icon: Icon }, i) => (
          <Reveal key={title} delay={i * 100} className="h-full">
            <div className="glass tap group h-full rounded-3xl border-2 border-white p-4 text-center shadow-[0_8px_24px_rgba(255,111,168,0.15)] hover:-translate-y-1">
              <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-gradient-to-b from-[#fff1f7] to-[#ffd9e8] shadow-inner transition group-hover:scale-110">
                <Icon className="animate-floaty size-7 text-miku-deep" aria-hidden="true" />
              </span>
              <h3 className="mt-2 font-display text-xl text-miku-deep">{title}</h3>
              <p className="mt-1 text-sm leading-snug text-[#8a3a62]">{text}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <a href={SITE.telegram} target="_blank" rel="noopener noreferrer" className="tap animate-glow mx-auto mt-4 flex w-fit items-center gap-2 rounded-full border-2 border-white bg-gradient-to-b from-[#ff8ab8] to-[#f0609a] px-6 py-2.5 font-display text-white shadow-md">
          <Crown className="size-4" aria-hidden="true" /> Get Premium
        </a>
      </Reveal>
    </section>
  )
}
