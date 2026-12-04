import { NextResponse } from 'next/server'
import { sendMail } from '@/lib/mailer'

const TURNSTILE_API_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'

export async function POST(request: Request) {
  try {
    const { message, email, token } = await request.json()

    if (!message || !token) {
      return new NextResponse(null, { status: 400 })
    }

    const turnstileResponse = await fetch(TURNSTILE_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        secret: process.env.TURNSTILE_SECRET_KEY ?? '',
        response: token
      })
    })
    const turnstileResponseJson = await turnstileResponse.json()
    if (!turnstileResponseJson.success) {
      return new NextResponse(null, { status: 400 })
    }

    await sendMail({
      from: `RSS愛好会 <${process.env.EMAIL_FROM}>`,
      to: process.env.EMAIL_TO,
      replyTo: email || undefined,
      subject: '【RSS愛好会】お問い合わせ',
      text: message
    })

    return new NextResponse(null, { status: 201 })
  } catch {
    return new NextResponse(null, { status: 500 })
  }
}
