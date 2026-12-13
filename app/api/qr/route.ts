import { NextResponse } from 'next/server'

export async function GET() {
  const base = process.env.BOT_API_URL
  if (!base) return NextResponse.json({ error: 'Bot server is not connected yet.' }, { status: 503 })
  try {
    const res = await fetch(`${base}/qr`, { cache: 'no-store' })
    const data = await res.json()
    if (!res.ok || !data?.qr) throw new Error('bad response')
    return NextResponse.json({ qr: String(data.qr) })
  } catch {
    return NextResponse.json({ error: 'Could not get the QR code. Please try again.' }, { status: 502 })
  }
}
