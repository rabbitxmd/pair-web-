'use client'

import { useEffect, useState, type FormEvent } from 'react'
import Image from 'next/image'
import { ArrowRight, Check, ChevronDown, Copy, Heart, KeyRound, Loader2, Lock, QrCode, Ribbon, Sparkle, Sparkles, Star } from 'lucide-react'
import { TelegramIcon, WhatsAppIcon } from './brand-icons'
import { CountryPicker } from './country-picker'
import { findCountry, flagOf } from '@/lib/countries'
import { SITE } from '@/lib/site'
import { useInteractionSound } from '@/lib/use-interaction-sound'

type Status = 'idle' | 'loading' | 'success' | 'error'
type Mode = 'code' | 'qr' | 'bot'

export function PairCodeCard() {
  const [number, setNumber] = useState('')
  const [code, setCode] = useState<string | null>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const playSound = useInteractionSound()
  const [mode, setMode] = useState<Mode>('code')
  const [country, setCountry] = useState('IN')
  const [pickerOpen, setPickerOpen] = useState(false)
  const cc = findCountry(country)
  useEffect(() => {
    const region = navigator.language?.split('-')[1]?.toUpperCase()
    if (region && findCountry(region).iso === region) setCountry(region)
  }, [])
  useEffect(() => {
    const h = (e: Event) => setMode((e as CustomEvent<Mode>).detail)
    window.addEventListener('rx-mode', h)
    return () => window.removeEventListener('rx-mode', h)
  }, [])
  const [qr, setQr] = useState<string | null>(null)
  const [qrLoading, setQrLoading] = useState(false)
  const [qrError, setQrError] = useState('')

  async function handleQr() {
    setQrError('')
    setQrLoading(true)
    try {
      const res = await fetch('/api/qr', { cache: 'no-store' })
      const data = await res.json()
      if (!res.ok || !data?.qr) throw new Error(data?.error || 'Could not get the QR code. Please try again.')
      setQr(data.qr)
      playSound('success')
    } catch (err) {
      playSound('error')
      setQrError(err instanceof Error ? err.message : 'Could not get the QR code. Please try again.')
    } finally {
      setQrLoading(false)
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    setCopied(false)

    const raw = number.replace(/\D/g, '')
    const digits = number.trim().startsWith('+') ? raw : cc.dial + raw.replace(/^0+/, '')
    if (digits.length < 8 || digits.length > 15) {
      playSound('error')
      setStatus('error')
      setError('Please enter a valid WhatsApp number with country code.')
      return
    }

    setStatus('loading')
    try {
      const res = await fetch('/api/pair', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ number: digits }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.error || 'Something went wrong. Please try again.')
      setCode(data.code)
      setStatus('success')
      playSound('success')
    } catch (err) {
      playSound('error')
      setStatus('error')
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    }
  }

  async function handleCopy() {
    if (!code) return
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      playSound('copy')
      setTimeout(() => setCopied(false), 2000)
    } catch {
      playSound('error')
      setError('Could not copy. Please copy the code manually.')
    }
  }

  return (
    <section
      id="pair"
      aria-labelledby="pair-title"
      className="glass relative scroll-mt-4 rounded-3xl border-2 border-white p-4 shadow-[0_10px_40px_rgba(255,111,168,0.18)] sm:p-8"
    >
      <Ribbon className="animate-sway absolute -left-3 -top-4 size-10 fill-[#d9ccff] text-lilac drop-shadow-md sm:size-12" aria-hidden="true" />
      <Sparkle className="absolute right-4 top-4 size-4 fill-miku text-miku animate-twinkle" aria-hidden="true" />
      <Star className="absolute -right-2 bottom-24 size-5 fill-[#ffe58a] text-[#f5cf4a] animate-twinkle [animation-delay:1s]" aria-hidden="true" />
      <Heart className="absolute -bottom-2 left-6 size-4 fill-[#ffc2da] text-[#ff8fb8] animate-floaty" aria-hidden="true" />
      <Image src="/images/strawberry.webp" alt="" width={448} height={540} className="animate-floaty pointer-events-none absolute -top-10 right-2 w-14 sm:w-20" />
      <div className="text-center">
        <h2
          id="pair-title"
          className="flex items-center justify-center gap-2 font-display text-2xl font-bold text-miku-deep sm:text-3xl"
        >
          <Heart className="animate-heartbeat size-4 fill-lilac text-lilac" aria-hidden="true" />
          <TelegramIcon className="animate-floaty size-7 text-miku-deep [animation-duration:3s] sm:size-8" />
          Pair Your Bot
          <Heart className="animate-heartbeat size-4 fill-lilac text-lilac [animation-delay:0.8s]" aria-hidden="true" />
        </h2>
        <p className="mt-2 text-sm text-[#8a3a62] sm:text-base">
          Choose how you want to connect your WhatsApp
        </p>
      </div>

      <div role="tablist" aria-label="Pairing method" className="mx-auto mt-4 flex max-w-sm gap-1 rounded-full border border-white bg-white/70 p-1">
        {([['code', 'Pair Code', KeyRound], ['qr', 'QR Code', QrCode], ['bot', 'Telegram', TelegramIcon]] as const).map(([id, label, Icon]) => (
          <button key={id} type="button" role="tab" aria-selected={mode === id} onClick={() => { navigator.vibrate?.(12); setMode(id) }} className={`tap flex flex-1 items-center justify-center gap-1.5 rounded-full px-2 py-2 text-xs font-bold transition sm:text-sm ${mode === id ? 'bg-gradient-to-b from-[#ff8ab8] to-[#f0609a] text-white shadow-md' : 'text-miku-deep hover:bg-accent'}`}>
            <Icon className="size-4" aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>

      {mode === 'code' && (<div key="code" className="animate-pop-in">
      <form onSubmit={handleSubmit} className="mt-5" noValidate>
        <label htmlFor="wa-number" className="sr-only">
          WhatsApp number
        </label>
        <div className="rx-border rounded-2xl p-[2.5px]">
        <div className="flex items-center gap-3 rounded-[0.9rem] bg-white p-2">
          <button type="button" onClick={() => setPickerOpen(true)} aria-label={`Country code +${cc.dial}, ${cc.name}. Tap to change`} className="tap flex shrink-0 items-center gap-1.5 rounded-xl border-2 border-white bg-gradient-to-b from-[#fff1f7] to-[#ffd9e8] px-2.5 py-2 font-bold text-miku-deep shadow-sm">
            <span className="text-2xl leading-none" aria-hidden="true">{flagOf(cc.iso)}</span>
            <span className="text-base">+{cc.dial}</span>
            <ChevronDown className="size-4" aria-hidden="true" />
          </button>
          <input
            id="wa-number"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="WhatsApp number"
            value={number}
            onChange={(e) => setNumber(e.target.value)}
            aria-invalid={status === 'error'}
            aria-describedby="wa-hint"
            className="min-w-0 flex-1 bg-transparent py-2 text-xl font-bold tracking-wider text-[#7a2a4f] outline-none placeholder:text-base placeholder:font-semibold placeholder:tracking-normal placeholder:text-[#b07a95]"
          />
          {number.replace(/\D/g, '').length >= 6 && <Check className="animate-pop-in mr-1 size-6 shrink-0 text-whatsapp" aria-hidden="true" />}
        </div>
        </div>
        <p id="wa-hint" className="mt-2.5 flex items-center gap-1.5 pl-1 text-xs font-bold text-[#8a3a62]">
          <span aria-hidden="true">{flagOf(cc.iso)}</span>
          {cc.name} (+{cc.dial}) - tap the flag to search all countries
        </p>
        <button
          type="submit"
          disabled={status === 'loading'}
          className="tap animate-glow group mt-4 flex w-full items-center justify-center gap-3 rounded-2xl border-2 border-white bg-gradient-to-r from-[#ff7fb0] via-[#ff9cc8] to-[#ff7fb0] py-3.5 font-display text-lg font-semibold text-white shadow-[0_8px_24px_rgba(240,96,154,0.35)] transition hover:brightness-105 active:scale-[0.99] disabled:opacity-80 sm:text-xl"
        >
          {status === 'loading' ? (
            <>
              <Loader2 className="size-5 animate-spin" aria-hidden="true" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="size-5 animate-twinkle" aria-hidden="true" />
              Get My Pair Code
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </>
          )}
        </button>

        {status === 'error' && error && (
          <p role="alert" className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-center text-sm font-semibold text-destructive">
            {error}
          </p>
        )}
      </form>

      <div key={code ? 'got' : 'wait'} className={`relative mt-5 rounded-2xl border-2 bg-white/70 p-4 sm:p-5 ${code ? 'animate-box-in border-miku/60 bg-white shadow-[0_0_0_4px_rgba(255,111,168,0.15),0_14px_34px_rgba(255,111,168,0.35)]' : 'border-border'}`}>
        {code && [['-120px', '-70px'], ['120px', '-80px'], ['-90px', '60px'], ['100px', '70px'], ['0px', '-100px'], ['-140px', '0px'], ['140px', '5px']].map(([x, y], i) => <Heart key={i} style={{ ['--x' as string]: x, ['--y' as string]: y, animationDelay: `${i * 60}ms` }} className="animate-heart-burst pointer-events-none absolute left-1/2 top-1/2 size-5 fill-miku text-miku" aria-hidden="true" />)}
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="flex items-center gap-2 text-sm font-bold text-miku-deep sm:text-base">
              <Lock className="size-4" aria-hidden="true" />
              Your Pairing Code
            </p>
            <div key={code ?? 'empty'} aria-live="polite" aria-label={code ?? 'Pair code will appear here'} className="mt-2 flex flex-wrap gap-1.5 [perspective:600px]">
              {(code ?? 'XXXXXXXX').split('').map((c, i) => c === '-' ? <span key={i} className="self-center font-display text-2xl text-miku">-</span> : <span key={i} style={{ animationDelay: code ? `${i * 80}ms` : undefined }} className={`${code ? 'animate-tile-in border-white bg-gradient-to-b from-[#ffe1ec] to-[#ffb3d1] text-[#c2447a] shadow-md' : 'border-border bg-white/60 text-[#f0609a]/30'} flex size-9 items-center justify-center rounded-xl border-2 font-display text-2xl sm:size-11 sm:text-3xl`}>{c}</span>)}
            </div>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            disabled={!code}
            className="flex shrink-0 items-center gap-2 rounded-xl border-2 border-white bg-gradient-to-b from-[#ff8ab8] to-[#f0609a] px-4 py-2.5 font-display text-sm font-semibold text-white shadow-md transition hover:brightness-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 sm:px-6 sm:text-base"
          >
            {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
            {copied ? 'Copied!' : 'Copy Code'}
          </button>
        </div>
        <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-[#8a3a62] sm:text-sm">
          <Heart className="size-3.5 shrink-0 fill-lilac text-lilac" aria-hidden="true" />
          Use this code in your WhatsApp to pair with the bot.
          <Heart className="size-3.5 shrink-0 fill-lilac text-lilac" aria-hidden="true" />
        </p>
      </div>
      </div>)}

      {mode === 'qr' && (
        <div key="qr" className="animate-pop-in mt-5 text-center">
          <div className="mx-auto flex size-56 items-center justify-center rounded-2xl border-2 border-border bg-white p-3 shadow-inner">
            {qr ? <img src={qr} alt="WhatsApp pairing QR code" className="size-full" /> : <QrCode className="size-20 text-miku/40" aria-hidden="true" />}
          </div>
          <button type="button" onClick={handleQr} disabled={qrLoading} className="tap animate-glow mx-auto mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-white bg-gradient-to-r from-[#ff7fb0] via-[#ff9cc8] to-[#ff7fb0] py-3.5 font-display text-lg font-semibold text-white disabled:opacity-80">
            {qrLoading ? <Loader2 className="size-5 animate-spin" aria-hidden="true" /> : <QrCode className="size-5" aria-hidden="true" />}
            {qrLoading ? 'Generating...' : qr ? 'Refresh QR' : 'Generate QR'}
          </button>
          {qrError && <p role="alert" className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-sm font-semibold text-destructive">{qrError}</p>}
          <p className="mt-3 text-xs text-[#8a3a62] sm:text-sm">WhatsApp &gt; Linked Devices &gt; Link a Device, then scan this QR.</p>
        </div>
      )}

      {mode === 'bot' && (
        <div key="bot" className="animate-pop-in mt-5 text-center">
          <p className="text-sm text-[#8a3a62]">Prefer Telegram? Pair straight from our bot.</p>
          <a href={SITE.bot} target="_blank" rel="noopener noreferrer" className="tap animate-glow mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-white bg-gradient-to-r from-[#ff7fb0] via-[#ff9cc8] to-[#ff7fb0] py-3.5 font-display text-lg font-semibold text-white">
            <TelegramIcon className="size-5" />
            Open @rabbitpair_bot
          </a>
        </div>
      )}
      <CountryPicker open={pickerOpen} value={country} onSelect={setCountry} onClose={() => setPickerOpen(false)} />
    </section>
  )
}
