import { ChevronDown, CircleHelp } from 'lucide-react'
import { Reveal } from './reveal'
import { SectionTitle } from './section-title'

export const FAQS = [
  {
    q: 'What is a WhatsApp pairing code?',
    a: 'A pairing code is an 8 character code that lets you link a device or bot to your WhatsApp account using your phone number instead of scanning a QR code.',
  },
  {
    q: 'Where do I enter the pair code?',
    a: 'Open WhatsApp > Settings > Linked Devices > Link a Device > Link with phone number instead, then type the code shown on this page.',
  },
  {
    q: 'How do I pair with a QR code?',
    a: 'Choose the QR Code tab, tap Generate QR, then open WhatsApp > Settings > Linked Devices > Link a Device and scan the code on screen. Generate a new one if it expires.',
  },
  {
    q: 'Which number format should I use?',
    a: 'Use your full number with country code and no spaces, for example +91XXXXXXXXXX for India or +8801XXXXXXXX for Bangladesh.',
  },
  {
    q: 'How long is the code valid?',
    a: 'Pairing codes expire quickly (usually within a couple of minutes). If it expires, simply generate a new one.',
  },
  {
    q: 'Is my WhatsApp account safe?',
    a: 'We never ask for your password or OTP. Only enter the pairing code inside your own WhatsApp app, and you can remove the linked bot any time from Linked Devices.',
  },
  {
    q: 'Can I also use the bot in Telegram groups?',
    a: 'Yes. You can also pair through our Telegram bot @rabbitpair_bot, and message @rabbitxmd for setup help and updates.',
  },
  {
    q: 'How many commands does Rabbit XMD have?',
    a: 'Rabbit XMD has 300+ commands, including many group commands and premium commands. Send the bot menu command after pairing to see them all.',
  },
  {
    q: 'What are premium commands?',
    a: 'Premium commands are extra features for premium users. Message @rabbitxmd on Telegram to ask about premium access.',
  },
  {
    q: 'How do I use the Rabbit XMD bot?',
    a: 'Pair the bot with a code or QR, then open any chat on your linked WhatsApp and send the bot menu command to see its features. Message @rabbitxmd on Telegram if you need help.',
  },
  {
    q: 'How is Rabbit XMD different from other WhatsApp MD bots like Knightbot-MD, Toxic-MD, Mega-MD or Silva-MD?',
    a: 'Like other popular WhatsApp multi-device (MD) bots such as Knightbot-MD, Toxic-MD, MEGA-MD, Silva-MD, Phoenix-MD, Atlas-MD and Subzero-MD, Rabbit XMD links to your WhatsApp as a linked device and answers commands in your chats. Rabbit XMD focuses on a simple pairing website: get an 8 digit pair code or a QR in seconds, or pair through the Telegram bot @rabbitpair_bot, then use 300+ commands including group and premium commands.',
  },
  {
    q: 'What does XMD mean? Is it like BWM-XMD, Khan-XMD, Vortex-XMD or Kango-XMD?',
    a: 'XMD is a common naming style for WhatsApp multi-device bots, used by projects such as BWM-XMD, KHAN-XMD, VORTEX-XMD, KANGO-XMD, FEE-XMD, JINX-XMD, MAXX-XMD and SPIRITY-XMD. Rabbit XMD (also written RabbitXMD) is a separate bot made by MR RABBIT, with its own pairing site and command list.',
  },
  {
    q: 'Can I use Rabbit XMD instead of other WhatsApp bots for my group?',
    a: 'Yes. Rabbit XMD has many group commands for managing a WhatsApp group, plus 300+ commands overall and premium commands. Pair it with a code or QR, send the menu command, and see everything it can do. For help, message @rabbitxmd on Telegram.',
  },
  {
    q: 'How do I disconnect the bot?',
    a: 'Go to WhatsApp > Settings > Linked Devices, tap the Rabbit XMD session and choose Log Out. The bot will be disconnected immediately.',
  },
]

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-4">
      <Reveal>
        <SectionTitle id="faq-title" title="FAQ" subtitle="Everything about WhatsApp bot pairing" />
      </Reveal>
      <div className="mt-4 space-y-2.5">
        {FAQS.map(({ q, a }, i) => (
          <Reveal key={q} delay={i * 60}>
            <details className="glass group rounded-2xl border-2 border-white shadow-[0_4px_16px_rgba(255,111,168,0.1)] transition open:shadow-[0_10px_28px_rgba(255,111,168,0.2)]">
              <summary className="flex cursor-pointer list-none items-center gap-3 p-4 font-bold text-miku-deep [&::-webkit-details-marker]:hidden">
                <CircleHelp className="size-5 shrink-0 text-miku" aria-hidden="true" />
                <span className="flex-1 text-sm sm:text-base">{q}</span>
                <ChevronDown className="size-5 shrink-0 transition-transform duration-300 group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="animate-blur-in px-4 pb-4 pl-12 text-sm leading-relaxed text-[#8a3a62] [animation-duration:0.5s]">{a}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
