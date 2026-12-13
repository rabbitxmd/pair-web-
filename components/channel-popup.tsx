'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Heart, X } from 'lucide-react'
import { WhatsAppIcon } from './brand-icons'
import { SITE } from '@/lib/site'

export function ChannelPopup() {
  const [open, setOpen] = useState(false)
  const [closing, setClosing] = useState(false)

  useEffect(() => {
    try {
      if (sessionStorage.getItem('rx-popup') === '1') return
    } catch {}
    setOpen(true)
  }, [])

  function close() {
    if (closing) return
    setClosing(true)
    setTimeout(() => setOpen(false), 280)
    try {
      sessionStorage.setItem('rx-popup', '1')
    } catch {}
  }

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  if (!open) return null
  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center bg-[#7a2a4f]/40 p-4 backdrop-blur-sm ${closing ? 'animate-fade-out' : 'animate-fade-in'}`} onClick={close}>
      <div role="dialog" aria-modal="true" aria-labelledby="popup-title" onClick={(e) => e.stopPropagation()} style={{ backgroundImage: "linear-gradient(rgba(255,245,249,.82),rgba(255,245,249,.9)),url(/images/heart-bg.webp)", backgroundSize: "cover", backgroundPosition: "center" }} className={`${closing ? 'animate-pop-out' : 'animate-pop-in'} relative w-full max-w-sm rounded-3xl border-4 border-white p-5 text-center shadow-[0_20px_60px_rgba(240,96,154,0.4)]`}>
        <button type="button" onClick={close} aria-label="Close" className="tap absolute right-3 top-3 flex size-8 items-center justify-center rounded-full bg-white text-miku-deep shadow">
          <X className="size-4" />
        </button>
        <Image src="/images/dove.webp" alt="" width={800} height={800} className="animate-floaty mx-auto size-28 drop-shadow-lg" />
        <h2 id="popup-title" className="font-display text-2xl font-bold text-miku-deep">Follow our WhatsApp Channel</h2>
        <p className="mt-1 text-sm text-[#8a3a62]">Get updates, news and support from Rabbit XMD.</p>
        <a href={SITE.channel} target="_blank" rel="noopener noreferrer" onClick={close} className="tap mt-4 flex items-center gap-3 rounded-2xl border-2 border-white bg-white p-3 text-left shadow-md transition hover:-translate-y-0.5">
          <Image src="/images/wa-bow.webp" alt="" width={800} height={800} className="size-14 shrink-0 rounded-xl" />
          <span className="min-w-0">
            <span className="flex items-center gap-1 text-sm font-bold text-miku-deep"><WhatsAppIcon className="size-4 text-whatsapp" /> Rabbit XMD Channel</span>
            <span className="block truncate text-xs text-[#8a3a62]">{SITE.channel.replace('https://', '')}</span>
          </span>
        </a>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <a href={SITE.channel} target="_blank" rel="noopener noreferrer" onClick={close} className="tap flex items-center justify-center gap-1.5 rounded-2xl border-2 border-white bg-gradient-to-b from-[#ff8ab8] to-[#f0609a] py-2.5 font-display font-semibold text-white shadow-md">
            <Heart className="size-4 fill-white" aria-hidden="true" /> Join
          </a>
          <button type="button" onClick={close} className="tap rounded-2xl border-2 border-border bg-white py-2.5 font-display font-semibold text-miku-deep">Close</button>
        </div>
      </div>
    </div>
  )
}
