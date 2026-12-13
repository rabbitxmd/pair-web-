import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Rabbit XMD - WhatsApp Bot',
    short_name: 'Rabbit XMD',
    description: 'Get your Rabbit XMD WhatsApp pair code or QR code and learn how to use the bot.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffe9f1',
    theme_color: '#ffc2da',
    icons: [{ src: '/icon.png', sizes: '256x256', type: 'image/png' }, { src: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  }
}
