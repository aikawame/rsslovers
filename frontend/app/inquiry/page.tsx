import type { Metadata } from 'next'
import Hero from '@/components/Hero'
import InquiryForm from '@/components/InquiryForm'
import Section from '@/components/Section'

export const metadata: Metadata = {
  title: 'お問い合わせ',
  description: 'RSS愛好会へのお問い合わせフォームです。'
}

export default function Inquiry() {
  return (
    <>
      <Hero title={metadata.title} />
      <Section heading="お問い合わせフォーム">
        <InquiryForm />
      </Section>
    </>
  )
}
