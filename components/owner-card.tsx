import Image from 'next/image'
import { Crown } from 'lucide-react'
import { TelegramIcon, WhatsAppIcon } from './brand-icons'
import { Reveal } from './reveal'
import { SITE } from '@/lib/site'

export function OwnerCard() {
  return (
    <Reveal>
      <section id="owner" aria-labelledby="owner-title" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.7),rgba(255,255,255,.8)),url(/images/bunny-bg.webp)", backgroundSize: "cover", backgroundPosition: "center" }} className="relative mt-3 flex items-center gap-4 overflow-hidden rounded-3xl border-2 border-white p-4 shadow-[0_10px_30px_rgba(255,111,168,0.18)]">
        <Image src="/images/rabbit-bow.webp" alt="Owner rabbit with a pink bow" width={800} height={800} className="size-24 shrink-0 rounded-full border-4 border-white object-cover shadow-md sm:size-28" />
        <div className="min-w-0">
          <p className="flex items-center gap-1 text-xs font-bold text-miku"><Crown className="size-3.5" aria-hidden="true" /> Owner</p>
          <h2 id="owner-title" className="font-display text-2xl font-bold text-miku-deep">{SITE.owner}</h2>
          <p className="text-sm text-[#8a3a62]">{SITE.telegramUser}</p>
          <div className="mt-2 flex gap-2">
            <a href={SITE.telegram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 rounded-full bg-[#2aa3e8] px-3 py-1.5 text-xs font-bold text-white shadow"><TelegramIcon className="size-4" /> Telegram</a>
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 rounded-full bg-whatsapp px-3 py-1.5 text-xs font-bold text-white shadow"><WhatsAppIcon className="size-4" /> WhatsApp</a>
          </div>
        </div>
        <Image src="/images/angel.webp" alt="" width={716} height={848} className="animate-floaty pointer-events-none absolute -bottom-1 right-1 w-20 sm:w-28" />
      </section>
    </Reveal>
  )
}
