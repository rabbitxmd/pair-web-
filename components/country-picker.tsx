'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Check, Globe2, Search, X } from 'lucide-react'
import { COUNTRIES, flagOf } from '@/lib/countries'

type Props = { open: boolean; value: string; onSelect: (iso: string) => void; onClose: () => void }

export function CountryPicker({ open, value, onSelect, onClose }: Props) {
  const [q, setQ] = useState('')
  const [closing, setClosing] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const list = useMemo(() => {
    const s = q.trim().toLowerCase().replace(/^\+/, '')
    if (!s) return COUNTRIES
    return COUNTRIES.filter((c) => c.name.toLowerCase().includes(s) || c.iso.toLowerCase() === s || c.dial.startsWith(s))
  }, [q])

  function finish(iso?: string) {
    setClosing(true)
    setTimeout(() => {
      if (iso) onSelect(iso)
      setQ('')
      setClosing(false)
      onClose()
    }, 240)
  }

  useEffect(() => {
    if (!open) return
    const t = setTimeout(() => {
      inputRef.current?.focus()
      document.querySelector(`[data-iso="${value}"]`)?.scrollIntoView({ block: 'center' })
    }, 120)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && finish()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      clearTimeout(t)
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  if (!open) return null
  return createPortal(
    <div className={`fixed inset-0 z-[60] flex items-start justify-center bg-[#7a2a4f]/45 p-3 pt-[8vh] backdrop-blur-sm ${closing ? 'animate-fade-out' : 'animate-fade-in'}`} onClick={() => finish()}>
      <div role="dialog" aria-modal="true" aria-label="Select country" onClick={(e) => e.stopPropagation()} className={`${closing ? 'animate-pop-out' : 'animate-pop-in'} w-full max-w-sm overflow-hidden rounded-3xl border-4 border-white bg-[#fff5f9] shadow-[0_20px_60px_rgba(240,96,154,0.45)]`}>
        <div className="flex items-center justify-between bg-gradient-to-r from-[#ff9ccb] to-[#f0609a] px-4 py-3 text-white">
          <span className="flex items-center gap-2 font-display text-xl">
            <Globe2 className="size-5" aria-hidden="true" /> Select Country
            <span className="rounded-full bg-white/30 px-2 py-0.5 text-xs font-bold">{COUNTRIES.length}</span>
          </span>
          <button type="button" aria-label="Close" onClick={() => finish()} className="tap flex size-8 items-center justify-center rounded-full bg-white/30"><X className="size-4" /></button>
        </div>
        <div className="p-3">
          <div className="rx-border rounded-2xl p-[2.5px]">
            <label className="flex items-center gap-2 rounded-[0.9rem] bg-white px-3 py-2.5">
              <Search className="size-5 shrink-0 text-miku" aria-hidden="true" />
              <input ref={inputRef} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search country or code (e.g. India, 91)" className="min-w-0 flex-1 bg-transparent text-base font-bold text-[#7a2a4f] outline-none placeholder:font-semibold placeholder:text-[#b07a95]" />
              {q && <button type="button" aria-label="Clear" onClick={() => setQ('')} className="tap text-miku-deep"><X className="size-4" /></button>}
            </label>
          </div>
        </div>
        <ul className="max-h-[52vh] overflow-y-auto px-2 pb-3">
          {list.map((c) => (
            <li key={c.iso}>
              <button type="button" data-iso={c.iso} onClick={() => finish(c.iso)} className={`tap flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left ${c.iso === value ? 'bg-gradient-to-r from-[#ffd9e8] to-[#ffe9f1]' : 'hover:bg-white'}`}>
                <span className="text-2xl leading-none" aria-hidden="true">{flagOf(c.iso)}</span>
                <span className="min-w-0 flex-1 truncate font-bold text-[#7a2a4f]">{c.name}</span>
                <span className="font-display text-miku-deep">+{c.dial}</span>
                {c.iso === value && <Check className="size-4 text-whatsapp" aria-hidden="true" />}
              </button>
            </li>
          ))}
          {list.length === 0 && <li className="px-3 py-8 text-center text-sm font-bold text-[#8a3a62]">No country found</li>}
        </ul>
      </div>
    </div>,
    document.body,
  )
}
