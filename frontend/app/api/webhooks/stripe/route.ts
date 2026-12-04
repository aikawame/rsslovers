import { NextResponse } from 'next/server'
import Stripe from 'stripe'
import { sendMail } from '@/lib/mailer'

const cryptoProvider = Stripe.createSubtleCryptoProvider()

export async function POST(request: Request) {
  try {
    const signature = request.headers.get('stripe-signature')

    if (!signature) {
      return new NextResponse(null, { status: 400 })
    }

    const rawBody = await request.text()

    const stripe = new Stripe(process.env.STRIPE_API_KEY, {
      httpClient: Stripe.createFetchHttpClient()
    })

    let event: Stripe.Event
    try {
      event = await stripe.webhooks.constructEventAsync(
        rawBody,
        signature,
        process.env.STRIPE_WEBHOOK_SECRET,
        undefined,
        cryptoProvider
      )
    } catch {
      return new NextResponse(null, { status: 400 })
    }

    await sendMail({
      from: `RSS愛好会 <${process.env.EMAIL_FROM}>`,
      to: process.env.EMAIL_TO,
      subject: '【RSS愛好会】Stripeイベントのお知らせ',
      text: JSON.stringify(event.data.object)
    })

    return NextResponse.json({ received: true }, { status: 200 })
  } catch {
    return new NextResponse(null, { status: 500 })
  }
}
