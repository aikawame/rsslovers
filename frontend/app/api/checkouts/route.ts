import { type NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'

export async function POST(request: NextRequest) {
  try {
    const origin = request.headers.get('origin')
    const price = request.nextUrl.searchParams.get('price')
    const priceId = price ? process.env[`STRIPE_PRICE_${price}`] : undefined

    if (!priceId) {
      return new NextResponse(null, { status: 400 })
    }

    const stripe = new Stripe(process.env.STRIPE_API_KEY, {
      httpClient: Stripe.createFetchHttpClient()
    })

    const session = await stripe.checkout.sessions.create({
      line_items: [
        {
          price: priceId,
          quantity: 1
        }
      ],
      mode: 'subscription',
      success_url: `${origin}/thanks`,
      cancel_url: `${origin}/support`
    })

    if (!session.url) {
      throw new Error()
    }

    return NextResponse.redirect(session.url, 303)
  } catch {
    return new NextResponse(null, { status: 500 })
  }
}
