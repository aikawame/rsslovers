declare namespace NodeJS {
  interface ProcessEnv {
    readonly NODE_ENV: 'development' | 'production' | 'test'
    readonly NEXT_PUBLIC_ANALYTICS_ID: string
    readonly NEXT_PUBLIC_ASSETS_URL: string

    readonly STRIPE_API_KEY: string
    readonly STRIPE_WEBHOOK_SECRET: string
    readonly STRIPE_PRICE_100: string
    readonly STRIPE_PRICE_300: string
    readonly STRIPE_PRICE_1000: string

    readonly NEXT_PUBLIC_TURNSTILE_SITE_KEY: string
    readonly TURNSTILE_SECRET_KEY: string

    readonly EMAIL_FROM: string
    readonly EMAIL_TO: string
    readonly RESEND_API_KEY: string
  }
}

declare module '*/config/supporters.yml' {
  const config: {
    id: string
    name: string
    members: string[]
  }[]
  export default config
}

declare module '*.yml' {
  const data: Record<string, any>[]
  export default data
}
