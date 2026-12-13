import Image from 'next/image'
import { GoButton } from './app-shell'
import { Crown, Heart, Sparkle, Star, Terminal, Users } from 'lucide-react'

const BADGES = [
  { label: '300+ Commands', icon: Terminal },
  { label: 'Group Tools', icon: Users },
  { label: 'Premium', icon: Crown },
]

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative px-3 pt-2 text-center sm:px-6">
      <Star className="absolute left-[4%] top-[4%] size-6 fill-[#ffe58a] text-[#f5cf4a] animate-twinkle" aria-hidden="true" />
      <Sparkle className="absolute right-[8%] top-[10%] size-5 fill-white text-white animate-twinkle [animation-delay:1s]" aria-hidden="true" />
      <Heart className="absolute left-[10%] top-[28%] size-5 fill-[#ffc2da] text-[#ff8fb8] animate-floaty" aria-hidden="true" />

      <div className="animate-blur-in relative flex flex-col items-center">
        <Crown className="animate-sway size-8 text-miku-deep sm:size-11" strokeWidth={2.2} aria-hidden="true" />
        <h1 id="hero-title" className="relative mt-1">
          <Sparkle className="absolute -right-5 top-0 size-5 fill-miku text-miku animate-twinkle sm:-right-8 sm:size-7" aria-hidden="true" />
          <span className="block bg-gradient-to-b from-[#ff9ccb] via-[#ff6fa8] to-[#c2447a] bg-clip-text font-display text-6xl leading-none text-transparent drop-shadow-[0_4px_0_#ffffff] sm:text-8xl">
            RABBIT XMD
          </span>
          <span className="mt-1 flex items-center justify-center gap-2 font-script text-3xl font-bold text-miku-deep sm:text-5xl">
            <Heart className="animate-heartbeat size-5 text-miku-deep sm:size-7" strokeWidth={2.5} aria-hidden="true" />
            Pair Your Bot
            <Heart className="animate-heartbeat size-5 text-miku-deep [animation-delay:0.8s] sm:size-7" strokeWidth={2.5} aria-hidden="true" />
          </span>
        </h1>
        <p className="mt-3 max-w-xs text-base font-bold leading-snug text-[#7a2a4f] sm:max-w-md sm:text-xl">
          Get your WhatsApp pair code or QR easily from here
        </p>
      </div>

      <div className="animate-blur-in relative mx-auto mt-8 w-[62%] max-w-xs [animation-delay:200ms]">
        <div aria-hidden="true" className="absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(255,143,184,0.55),transparent_70%)]" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 top-[14%] rounded-full border-4 border-white bg-[linear-gradient(135deg,#ffd0e2,#fff1f7)] shadow-[inset_0_0_30px_rgba(255,143,184,0.5),0_10px_30px_rgba(255,111,168,0.3)]" />
        <div aria-hidden="true" className="animate-spin-slow absolute -inset-x-2 -bottom-2 top-[10%] rounded-full border-2 border-dashed border-[#ff8fb8]/70" />
        <Image src="/images/rabbit-crown-cut.webp" alt="A fluffy white rabbit wearing a heart crown" width={1368} height={1470} className="animate-floaty relative z-[5] w-full [animation-duration:6s] [filter:drop-shadow(0_0_2px_#fff)_drop-shadow(0_0_3px_#fff)_drop-shadow(0_14px_16px_rgba(255,111,168,0.45))]" priority />
        <Image src="/images/headphone.webp" alt="" width={817} height={1000} className="animate-floaty pointer-events-none absolute -left-10 -top-6 z-10 w-16 drop-shadow-md sm:-left-16 sm:w-24" />
        <Image src="/images/cherry.webp" alt="" width={973} height={1000} className="animate-sway pointer-events-none absolute -right-9 -top-8 z-10 w-16 drop-shadow-md sm:-right-14 sm:w-24" />
        <Image src="/images/roses.webp" alt="" width={879} height={999} className="animate-floaty pointer-events-none absolute -bottom-8 -left-14 z-10 w-28 drop-shadow-lg [animation-delay:0.6s] sm:-left-24 sm:w-44" />
        <Image src="/images/tulips.webp" alt="" width={580} height={672} className="animate-floaty pointer-events-none absolute -bottom-6 -right-10 z-10 w-24 drop-shadow-lg [animation-delay:1.2s] sm:-right-20 sm:w-36" />
        <Image src="/images/angel.webp" alt="" width={716} height={848} className="animate-floaty pointer-events-none absolute -bottom-12 left-1/2 z-10 w-20 -translate-x-1/2 drop-shadow-lg [animation-delay:0.3s] sm:w-28" />
      </div>

      <ul className="relative z-20 mt-16 flex flex-wrap items-center justify-center gap-2 sm:mt-20 sm:gap-3">
        {BADGES.map(({ label, icon: Icon }, i) => (
          <li key={label} style={{ animationDelay: `${400 + i * 150}ms` }} className="animate-blur-in glass flex items-center gap-1.5 rounded-full border border-white px-3 py-1.5 text-xs font-bold text-miku-deep shadow-sm sm:px-5 sm:py-2 sm:text-base">
            <Icon className="size-3.5 sm:size-4" aria-hidden="true" />
            {label}
          </li>
        ))}
      </ul>
      <div className="mt-5 flex justify-center gap-3">
        <GoButton to="pair" className="tap animate-glow flex items-center gap-2 rounded-full border-2 border-white bg-gradient-to-b from-[#ff8ab8] to-[#f0609a] px-6 py-3 font-display text-lg text-white shadow-lg">Get Pair Code</GoButton>
        <GoButton to="commands" className="tap flex items-center gap-2 rounded-full border-2 border-white bg-white/80 px-6 py-3 font-display text-lg text-miku-deep shadow-md">Commands</GoButton>
      </div>
    </section>
  )
}
