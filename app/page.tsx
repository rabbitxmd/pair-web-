import Image from 'next/image'
import { AboutBot } from '@/components/about-bot'
import { AppShell } from '@/components/app-shell'
import { ChannelPopup } from '@/components/channel-popup'
import { ClickSound } from '@/components/click-sound'
import { Commands } from '@/components/commands'
import { Faq } from '@/components/faq'
import { Features } from '@/components/features'
import { FloatingDecor } from '@/components/floating-decor'
import { Hero } from '@/components/hero'
import { HowItWorks } from '@/components/how-it-works'
import { OwnerCard } from '@/components/owner-card'
import { PairCodeCard } from '@/components/pair-code-card'
import { Reveal } from '@/components/reveal'
import { SiteFooter } from '@/components/site-footer'
import { Terms } from '@/components/terms'

const GINGHAM = {
  backgroundImage:
    'linear-gradient(90deg, rgba(255,182,210,.2) 50%, transparent 50%), linear-gradient(rgba(255,182,210,.2) 50%, transparent 50%)',
  backgroundSize: '48px 48px',
}

const wrap = 'mx-auto max-w-3xl px-4 pb-10 pt-5 sm:px-10'

function Decor() {
  return (
    <div className="mt-8 flex items-end justify-center gap-2">
      <Image src="/images/tulips.webp" alt="" width={928} height={1075} className="animate-floaty w-24" />
      <Image src="/images/roses.webp" alt="" width={1406} height={1598} className="animate-floaty w-32 [animation-delay:0.8s]" />
      <Image src="/images/cherry.webp" alt="" width={1556} height={1600} className="animate-floaty w-24 [animation-delay:1.6s]" />
    </div>
  )
}

export default function Page() {
  return (
    <div className="relative min-h-dvh overflow-x-hidden bg-[#ffe9f1]">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0" style={GINGHAM} />
      <FloatingDecor />
      <ClickSound />
      <ChannelPopup />
      <div className="relative z-10 mx-auto max-w-3xl">
        <AppShell
          footer={<SiteFooter />}
          views={{
            home: (
              <div className="pt-3">
                <Hero />
                <div className="mt-10 px-4 pb-8 sm:px-10"><Features /></div>
              </div>
            ),
            pair: (
              <div className={`${wrap} space-y-8`}>
                <Reveal><PairCodeCard /></Reveal>
                <HowItWorks />
              </div>
            ),
            commands: <div className={wrap}><Commands /><Decor /></div>,
            owner: <div className={wrap}><OwnerCard /><Decor /></div>,
            about: <div className={wrap}><AboutBot /></div>,
            faq: <div className={wrap}><Faq /></div>,
            terms: <div className={wrap}><Terms /></div>,
          }}
        />
      </div>
    </div>
  )
}
