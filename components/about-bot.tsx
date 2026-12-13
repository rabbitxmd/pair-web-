import Image from 'next/image'
import { Reveal } from './reveal'
import { SectionTitle } from './section-title'

export function AboutBot() {
  return (
    <section id="about-bot" aria-labelledby="about-bot-title" className="scroll-mt-4">
      <Reveal>
        <SectionTitle id="about-bot-title" title="About Rabbit XMD" subtitle="WhatsApp MD bot by MR RABBIT" />
      </Reveal>
      <Reveal>
        <Image src="/images/welcome.webp" alt="Welcome to Rabbit XMD" width={736} height={414} className="mx-auto mt-4 w-full max-w-sm rounded-3xl border-4 border-white shadow-md" />
        <div className="glass mt-4 space-y-3 rounded-3xl border-2 border-white p-4 text-sm leading-relaxed text-[#7a2a4f] sm:p-6 sm:text-base">
          <h3 className="font-display text-xl text-miku-deep">What is Rabbit XMD?</h3>
          <p>Rabbit XMD is a free, fast and cute WhatsApp multi-device bot with 300+ commands, including many group commands and premium commands. You link it to your own WhatsApp account using a pair code or a QR code, and it works as a linked device.</p>
          <h3 className="font-display text-xl text-miku-deep">How to use the Rabbit XMD bot</h3>
          <ol className="list-decimal space-y-1 pl-5">
            <li>Choose Pair Code or QR Code above (or use our Telegram bot @rabbitpair_bot).</li>
            <li>For a pair code, enter your WhatsApp number with country code and tap Get My Pair Code.</li>
            <li>Open WhatsApp, go to Settings, Linked Devices, then Link a Device.</li>
            <li>Enter the code, or scan the QR, and the bot connects to your account.</li>
            <li>Send the bot menu command in any chat to see what it can do.</li>
          </ol>
          <h3 className="font-display text-xl text-miku-deep">Need help?</h3>
          <p>Message the owner MR RABBIT on Telegram at @rabbitxmd, or follow the Rabbit XMD WhatsApp channel for updates.</p>
        </div>
      </Reveal>
    </section>
  )
}
