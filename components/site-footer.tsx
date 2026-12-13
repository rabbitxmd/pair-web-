import Image from 'next/image'
import { CircleHelp, Heart, Home, Lock, ScrollText, Sparkle, User } from 'lucide-react'
import { TelegramIcon, WhatsAppIcon } from './brand-icons'
import { SITE } from '@/lib/site'

const LINKS = [
  { label: 'Home', href: '#home', icon: Home },
  { label: 'Pair Code', href: '#pair', icon: Lock },
  { label: 'Owner', href: '#owner', icon: User },
  { label: 'FAQ', href: '#faq', icon: CircleHelp },
  { label: 'Terms', href: '#terms', icon: ScrollText },
]

const SOCIALS = [
  { label: 'WhatsApp Channel', href: SITE.channel, icon: WhatsAppIcon, bg: 'bg-whatsapp' },
  { label: 'Telegram Bot', href: SITE.bot, icon: TelegramIcon, bg: 'bg-[#2aa3e8]' },
  { label: 'Owner on Telegram', href: SITE.telegram, icon: TelegramIcon, bg: 'bg-[#ff7fb0]' },
  { label: 'Owner on WhatsApp', href: SITE.whatsapp, icon: WhatsAppIcon, bg: 'bg-lilac' },
]

export function SiteFooter() {
  return (
    <footer id="contact" className="relative z-10 scroll-mt-4 px-3 pb-4 sm:px-5">
      <Image src="/images/kitten.webp" alt="" width={800} height={400} className="pointer-events-none relative z-10 mx-auto -mb-5 w-56 rounded-3xl border-4 border-white shadow-md sm:w-72" />
      <div style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.72),rgba(255,255,255,.8)),url(/images/moon-bg.webp)", backgroundSize: "cover", backgroundPosition: "center" }} className="relative rounded-3xl border-2 border-white p-5 pt-8 shadow-[0_10px_30px_rgba(255,111,168,0.18)] sm:p-7">
        <div className="text-center">
          <p className="font-display text-3xl font-bold sm:text-4xl">
            <span className="bg-gradient-to-b from-[#ff9ccb] to-[#c2447a] bg-clip-text text-transparent">RABBIT XMD</span>
          </p>
          <p className="mt-1 flex items-center justify-center gap-1 text-xs text-miku sm:text-sm">
            <Sparkle className="size-3 fill-miku" aria-hidden="true" /> A Cute &amp; Fast WhatsApp Bot <Sparkle className="size-3 fill-miku" aria-hidden="true" />
          </p>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-4">
          <nav aria-label="Quick links">
            <h2 className="font-display text-base font-bold text-miku-deep sm:text-lg">Quick Links</h2>
            <ul className="mt-2 space-y-1.5">
              {LINKS.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a href={href} className="flex items-center gap-2 text-sm text-[#7a2a4f] transition hover:text-miku">
                    <Icon className="size-4 text-miku-deep" aria-hidden="true" /> {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="font-display text-base font-bold text-miku-deep sm:text-lg">Contact</h2>
            <ul className="mt-2 space-y-1.5 text-sm text-[#7a2a4f]">
              <li>Owner: <b>{SITE.owner}</b></li>
              <li>Telegram: {SITE.telegramUser}</li>
              <li>WhatsApp: +91 74393 82677</li>
              <li>Bot: @rabbitpair_bot</li>
            </ul>
          </div>
        </div>
        <ul className="mt-5 flex flex-wrap justify-center gap-2.5" aria-label="Follow us">
          {SOCIALS.map(({ label, href, icon: Icon, bg }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className={`flex size-10 items-center justify-center rounded-full text-white shadow-md transition hover:scale-110 ${bg}`}>
                <Icon className="size-5" />
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-4 flex items-center justify-center gap-1 text-xs text-[#7a2a4f]">
          Made with <Heart className="animate-heartbeat size-3.5 fill-miku-deep text-miku-deep" aria-label="love" /> by {SITE.owner}
        </p>
      </div>
      <div className="glass mx-auto mt-3 flex max-w-xl flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full border border-white px-4 py-2 text-xs text-[#7a2a4f]">
        <Heart className="size-3.5 fill-miku-deep text-miku-deep" aria-hidden="true" />
        <span>{'\u00A9 '}{new Date().getFullYear()} - Rabbit XMD</span>
        <span aria-hidden="true">{'\u2022'}</span>
        <span>All Rights Reserved</span>
      </div>
    </footer>
  )
}
