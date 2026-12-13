'use client'

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import Image from 'next/image'
import { CircleHelp, Home, Info, KeyRound, Menu, Phone, QrCode, ScrollText, Terminal, User, X } from 'lucide-react'
import { TelegramIcon } from './brand-icons'
import { SITE } from '@/lib/site'

export type ViewId = 'home' | 'pair' | 'commands' | 'owner' | 'about' | 'faq' | 'terms'

const TABS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'pair', label: 'Pair', icon: KeyRound },
  { id: 'commands', label: 'Commands', icon: Terminal },
  { id: 'owner', label: 'Owner', icon: User },
  { id: 'about', label: 'About', icon: Info },
  { id: 'faq', label: 'FAQ', icon: CircleHelp },
  { id: 'terms', label: 'Terms', icon: ScrollText },
] as const

const MENU: { label: string; icon: typeof Home; to?: ViewId; mode?: string; href?: string }[] = [
  { label: 'Home', icon: Home, to: 'home' },
  { label: 'Pair Code', icon: KeyRound, to: 'pair', mode: 'code' },
  { label: 'QR Code', icon: QrCode, to: 'pair', mode: 'qr' },
  { label: 'Telegram Bot', icon: TelegramIcon, to: 'pair', mode: 'bot' },
  { label: 'Commands', icon: Terminal, to: 'commands' },
  { label: 'Owner', icon: User, to: 'owner' },
  { label: 'About Bot', icon: Info, to: 'about' },
  { label: 'FAQ', icon: CircleHelp, to: 'faq' },
  { label: 'Terms', icon: ScrollText, to: 'terms' },
  { label: 'Contact', icon: Phone, href: '#contact' },
]

export function GoButton({ to, mode, className, children }: { to: ViewId; mode?: string; className?: string; children: ReactNode }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new CustomEvent('rx-go', { detail: { to, mode } }))}>
      {children}
    </button>
  )
}

export function AppShell({ views, footer }: { views: Record<ViewId, ReactNode>; footer: ReactNode }) {
  const [view, setView] = useState<ViewId>('home')
  const [menu, setMenu] = useState(false)
  const [closing, setClosing] = useState(false)
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({})

  const go = useCallback((to: ViewId, mode?: string) => {
    if (mode) window.dispatchEvent(new CustomEvent('rx-mode', { detail: mode }))
    setView(to)
    try {
      history.replaceState(null, '', '#' + to)
    } catch {}
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  useEffect(() => {
    const fromHash = () => {
      const h = location.hash.slice(1)
      if (TABS.some((t) => t.id === h)) setView(h as ViewId)
    }
    const onGo = (e: Event) => {
      const d = (e as CustomEvent).detail
      go(d.to, d.mode)
    }
    fromHash()
    window.addEventListener('hashchange', fromHash)
    window.addEventListener('rx-go', onGo)
    return () => {
      window.removeEventListener('hashchange', fromHash)
      window.removeEventListener('rx-go', onGo)
    }
  }, [go])

  useEffect(() => {
    tabRefs.current[view]?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
  }, [view])

  function closeMenu() {
    setClosing(true)
    setTimeout(() => {
      setMenu(false)
      setClosing(false)
    }, 280)
  }

  return (
    <>
      <header className="glass sticky top-0 z-40 border-b-2 border-white/80 px-3 pb-2 pt-[calc(env(safe-area-inset-top,0px)+0.5rem)] shadow-[0_6px_20px_rgba(255,111,168,0.15)] sm:px-5">
        <div className="flex items-center gap-2">
          <button type="button" aria-label="Open menu" onClick={() => setMenu(true)} className="tap flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-white bg-gradient-to-b from-[#ff8ab8] to-[#f0609a] text-white shadow-md">
            <Menu className="size-5" />
          </button>
          <button type="button" onClick={() => go('home')} aria-label="Rabbit XMD home" className="flex min-w-0 flex-1 items-center gap-2 text-left">
            <Image src="/images/cat-chibi.webp" alt="" width={80} height={68} className="w-10 shrink-0" priority />
            <span className="min-w-0">
              <span className="block bg-gradient-to-b from-[#ff9ccb] to-[#c2447a] bg-clip-text font-display text-2xl leading-none text-transparent sm:text-3xl">Rabbit XMD</span>
              <span className="block truncate font-script text-xs font-bold text-miku-deep sm:text-sm">WhatsApp Bot - Pair by Code or QR</span>
            </span>
          </button>
          <a href={SITE.bot} target="_blank" rel="noopener noreferrer" aria-label="Telegram bot" className="tap flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-white bg-[#2aa3e8] text-white shadow-md">
            <TelegramIcon className="size-5" />
          </a>
        </div>
        <nav aria-label="Main" className="mt-2 overflow-x-auto [scrollbar-width:none]">
          <ul role="tablist" className="flex min-w-max gap-1.5 sm:justify-center">
            {TABS.map(({ id, label, icon: Icon }) => (
              <li key={id}>
                <button ref={(el) => { tabRefs.current[id] = el }} type="button" role="tab" aria-selected={view === id} onClick={() => go(id)} className={`tap flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-bold ${view === id ? 'bg-gradient-to-b from-[#ff8ab8] to-[#f0609a] text-white shadow-md' : 'bg-white/70 text-miku-deep'}`}>
                  <Icon className="size-4" aria-hidden="true" />
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main>
        {(Object.keys(views) as ViewId[]).map((id) => (
          <div key={id} id={id} hidden={view !== id} className={view === id ? 'animate-page-in' : undefined}>
            {views[id]}
          </div>
        ))}
      </main>
      {footer}

      {menu && (
        <div className={`fixed inset-0 z-50 bg-[#7a2a4f]/40 backdrop-blur-sm ${closing ? 'animate-fade-out' : 'animate-fade-in'}`} onClick={closeMenu}>
          <aside role="dialog" aria-modal="true" aria-label="Menu" onClick={(e) => e.stopPropagation()} className={`${closing ? 'animate-slide-out' : 'animate-slide-in'} absolute left-0 top-0 flex h-full w-72 max-w-[80%] flex-col overflow-y-auto rounded-r-3xl border-r-4 border-white bg-[#fff5f9] p-4 shadow-2xl`}>
            <div className="flex items-center justify-between">
              <span className="font-display text-2xl text-miku-deep">Menu</span>
              <button type="button" aria-label="Close menu" onClick={closeMenu} className="tap flex size-8 items-center justify-center rounded-full bg-white text-miku-deep shadow"><X className="size-4" /></button>
            </div>
            <ul className="mt-4 space-y-1.5">
              {MENU.map(({ label, icon: Icon, to, mode, href }, i) => (
                <li key={label} className="animate-blur-in" style={{ animationDelay: `${i * 40}ms` }}>
                  <a href={href ?? '#' + to} onClick={(e) => { if (to) { e.preventDefault(); go(to, mode) } closeMenu() }} className="tap flex items-center gap-3 rounded-2xl bg-white/80 px-3 py-2.5 font-bold text-miku-deep shadow-sm">
                    <Icon className="size-5" aria-hidden="true" /> {label}
                  </a>
                </li>
              ))}
            </ul>
            <a href={SITE.channel} target="_blank" rel="noopener noreferrer" className="tap mt-4 rounded-2xl bg-whatsapp py-2.5 text-center font-display text-white shadow">Join WhatsApp Channel</a>
            <a href={SITE.telegram} target="_blank" rel="noopener noreferrer" className="tap mt-2 rounded-2xl bg-[#2aa3e8] py-2.5 text-center font-display text-white shadow">Telegram {SITE.telegramUser}</a>
          </aside>
        </div>
      )}
    </>
  )
}
