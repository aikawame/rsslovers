import type { Metadata } from 'next'
import Link from 'next/link'
import Hero from '@/components/Hero'
import Section from '@/components/Section'

export const metadata: Metadata = {
  title: 'ご支援ありがとうございます',
  description: 'RSS愛好会へのご支援に関するご案内です。'
}

export default function About() {
  return (
    <>
      <Hero title={metadata.title} />
      <Section heading="御礼">
        <p>
          RSS愛好会の活動にご協力いただきまして、誠にありがとうございます。
          いただきましたご支援に深く感謝し、有効活用させていただきます。
        </p>
        <p>
          ご支援者様のお名前をサイト内で掲示させていただきますので、 決済時のメールアドレスとお名前を添えて
          <Link href={'/inquiry'}>お問い合わせ</Link>いただけますと幸いです。
        </p>
        <p>今後ともRSS愛好会をよろしくお願いいたします。</p>
      </Section>
    </>
  )
}
