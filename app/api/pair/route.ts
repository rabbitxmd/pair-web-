import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  let number = ''
  try {
    number = String((await request.json())?.number ?? '')
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
  }
  const digits = number.replace(/\D/g, '')
  if (digits.length < 8 || digits.length > 15) {
    return NextResponse.json({ error: 'Please enter a valid WhatsApp number with country code.' }, { status: 400 })
  }
  const base = process.env.BOT_API_URL
  if (!base) return NextResponse.json({ error: 'Bot server is not connected yet.' }, { status: 503 })
  try {
    const res = await fetch(`${base}/pair?number=${digits}`, { cache: 'no-store' })
    const data = await res.json()
    if (!res.ok || !data?.code) throw new Error('bad response')
    return NextResponse.json({ code: String(data.code), number: digits })
  } catch {
    return NextResponse.json({ error: 'Could not get a pair code. Please try again.' }, { status: 502 })
  }
}
