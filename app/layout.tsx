import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Chewy, Dancing_Script, Quicksand } from 'next/font/google'
import './globals.css'
import Script from 'next/script'
import { ADS_SRC, SITE } from '@/lib/site'
import { FAQS } from '@/components/faq'
import { EXTRA_KEYWORDS } from '@/lib/keywords'

const fredoka = Chewy({ subsets: ['latin'], weight: '400', variable: '--font-fredoka' })
const nunito = Quicksand({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-nunito' })
const pacifico = Dancing_Script({ subsets: ['latin'], weight: ['600', '700'], variable: '--font-pacifico' })

const title = 'Rabbit XMD - Free WhatsApp Bot with 300+ Commands | Pair Code, QR & How to Use'
const description = 'Rabbit XMD is a fast, free WhatsApp MD bot by MR RABBIT with 300+ commands, group commands and premium commands. Get your WhatsApp pair code or QR code in seconds, pair via Telegram bot @rabbitpair_bot, and learn how to use the bot step by step.'
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: '%s | Rabbit XMD' },
  description,
  keywords: ['Rabbit XMD WhatsApp bot with 300+ commands', 'Rabbit XMD 2026', 'Rabbit XMD mini', 'Rabbit bot', 'Bunny bot', 'Bunny MD', 'Bunny XMD pair code', 'XMD', 'WhatsApp MD', 'WhatsApp MD bot pair', 'WhatsApp bot group commands', 'WhatsApp group management bot', 'WhatsApp bot premium commands', 'WhatsApp bot pair code generator', 'WhatsApp bot QR scanner', 'WhatsApp bot link device', 'WhatsApp bot website', 'free WhatsApp bot pairing site', 'how to get WhatsApp pair code', 'how to link WhatsApp bot', 'how to connect WhatsApp bot', 'WhatsApp bot Telegram', 'Telegram pair bot', 'best WhatsApp bot 2026', 'WhatsApp bot 2026', 'WhatsApp bot India', 'WhatsApp bot Bangladesh', 'WhatsApp userbot', 'Baileys bot', 'cute WhatsApp bot', 'kawaii WhatsApp bot', 'Rabbit XMD', 'RabbitXMD', 'Rabbit XMD bot', 'Rabbit XMD WhatsApp bot', 'Rabbit XMD pair code', 'Rabbit XMD QR code', 'Rabbit XMD pairing', 'Rabbit XMD pair site', 'Rabbit XMD commands', 'Rabbit XMD command list', 'Rabbit XMD menu', 'Rabbit XMD premium', 'Rabbit XMD group commands', 'Rabbit XMD Telegram bot', 'Rabbit XMD deploy', 'Rabbit XMD download', 'Rabbit XMD free', 'Rabbit XMD how to use', 'Rabbit XMD session', 'rabbitxmd', 'rabbit xmd md', 'Rabbit XMD by MR RABBIT', 'MR RABBIT', 'MR RABBIT bot', 'rabbitpair_bot', 'Bunny XMD', 'Rabbit MD', 'Rabbit mini bot', 'WhatsApp bot', 'WhatsApp MD bot', 'WhatsApp mini bot', 'WhatsApp multi device bot', 'WhatsApp bot 300+ commands', 'WhatsApp bot with 300 commands', 'WhatsApp group bot', 'WhatsApp group commands', 'WhatsApp group management bot', 'WhatsApp group admin bot', 'WhatsApp premium bot', 'WhatsApp premium commands', 'WhatsApp bot menu', 'WhatsApp bot command list', 'WhatsApp bot pair code', 'WhatsApp bot pairing website', 'WhatsApp bot QR code', 'WhatsApp bot QR scan', 'WhatsApp pairing code generator', 'WhatsApp pair code website', 'WhatsApp linked devices bot', 'link WhatsApp bot with phone number', 'link device with phone number', 'how to use WhatsApp bot', 'how to pair WhatsApp bot', 'how to connect WhatsApp bot', 'how to get pair code', 'free WhatsApp bot', 'best WhatsApp bot', 'cute WhatsApp bot', 'fast WhatsApp bot', '24/7 WhatsApp bot', 'Baileys WhatsApp bot', 'Baileys bot', 'multi device WhatsApp bot', 'WhatsApp bot Telegram pairing', 'Telegram pair bot', 'XMD bot', 'XMD WhatsApp bot', 'MD bot', 'WhatsApp bot India', 'WhatsApp bot Bangladesh', 'WhatsApp bot Pakistan', 'WhatsApp bot Nepal', 'হোয়াটসঅ্যাপ বট', 'হোয়াটসঅ্যাপ পেয়ার কোড', 'হোয়াটসঅ্যাপ বট কিভাবে ব্যবহার করবেন', 'রেবিট এক্সএমডি', 'WhatsApp bot Bengali'].concat(EXTRA_KEYWORDS),
  applicationName: 'Rabbit XMD',
  authors: [{ name: 'MR RABBIT', url: 'https://t.me/rabbitxmd' }],
  creator: 'MR RABBIT',
  publisher: 'Rabbit XMD',
  alternates: { canonical: '/' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  openGraph: { title, description, type: 'website', siteName: 'Rabbit XMD', url: '/', locale: 'en_US', images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Rabbit XMD WhatsApp bot - pair code, QR code and 300+ commands' }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/og.jpg'] },
  category: 'technology',
  manifest: '/manifest.webmanifest',
  formatDetection: { telephone: false, email: false, address: false },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION ?? 'dtbrPRewl9Q2DCmMbj2jiyLm_xVma4WHA1U20ZMvARM',
    yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION,
    other: process.env.NEXT_PUBLIC_BING_VERIFICATION ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_VERIFICATION } : undefined,
  },
  appleWebApp: { capable: true, title: 'Rabbit XMD', statusBarStyle: 'default' },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#ffc2da',
  width: 'device-width',
  initialScale: 1,
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', name: 'Rabbit XMD', alternateName: ['RabbitXMD', 'Rabbit XMD WhatsApp Bot'], url: siteUrl },
    {
      '@type': 'SoftwareApplication',
      name: 'Rabbit XMD',
      applicationCategory: 'CommunicationApplication',
      operatingSystem: 'WhatsApp, Telegram',
      description,
      featureList: ['300+ commands', 'Group commands', 'Premium commands', 'WhatsApp pair code login', 'QR code login', 'Telegram bot pairing'],
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      author: { '@type': 'Person', name: 'MR RABBIT', url: 'https://t.me/rabbitxmd' },
    },
    {
      '@type': 'Organization',
      name: 'Rabbit XMD',
      url: siteUrl,
      logo: `${siteUrl}/icon.png`,
      sameAs: [SITE.channel, SITE.telegram, SITE.bot],
    },
    {
      '@type': 'HowTo',
      name: 'How to pair the Rabbit XMD WhatsApp bot',
      step: [
        'Choose Pair Code, QR Code or the Telegram bot @rabbitpair_bot.',
        'Select your country, search it if needed, and enter your WhatsApp number.',
        'Tap Get My Pair Code, or Generate QR.',
        'Open WhatsApp, go to Linked Devices, tap Link a Device, and enter the code or scan the QR.',
        'Send the bot menu command in any chat to use the 300+ commands.',
      ].map((text, i) => ({ '@type': 'HowToStep', position: i + 1, text })),
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQS.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${fredoka.variable} ${nunito.variable} ${pacifico.variable}`}>
      <body className="font-semibold antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <noscript>
          <h1>Rabbit XMD - Free WhatsApp Bot</h1>
          <p>{description}</p>
        </noscript>
        {children}
        {process.env.NEXT_PUBLIC_DISABLE_ADS !== '1' && <Script src={ADS_SRC} strategy="afterInteractive" data-cfasync="false" />}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
