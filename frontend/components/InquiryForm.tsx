'use client'

import { Turnstile, type TurnstileInstance } from '@marsidev/react-turnstile'
import { type SubmitEvent, useRef, useState } from 'react'

export default function InquiryForm() {
  const formRef = useRef<HTMLFormElement>(null)
  const turnstileRef = useRef<TurnstileInstance>(null)
  const [token, setToken] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!token) {
      alert('認証が完了していません。暫く時間を置いてからもう一度お試しください。')
      return
    }

    const formData = new FormData(e.currentTarget)
    const data = {
      message: String(formData.get('message') ?? ''),
      email: String(formData.get('email') ?? ''),
      token
    }

    setIsSubmitting(true)
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })

      if (response.status === 201) {
        alert('お問い合わせを受け付けました。')
        formRef.current?.reset()
        turnstileRef.current?.reset()
        setToken('')
      } else {
        alert('お問い合わせの送信に失敗しました。暫く時間を置いてからもう一度お試しください。')
        turnstileRef.current?.reset()
        setToken('')
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit}>
      <p>RSS愛好会へのご意見・ご質問等はこちらへどうぞ。</p>
      <div className="columns">
        <div className="column">
          <textarea
            className="textarea"
            name="message"
            rows={10}
            placeholder="お問い合わせ内容"
            required
            disabled={isSubmitting}
          />
        </div>
      </div>
      <div className="columns is-vcentered">
        <div className="column is-two-thirds">
          <input
            className="input"
            name="email"
            type="email"
            placeholder="メールアドレス（返信をご希望の場合）"
            disabled={isSubmitting}
          />
        </div>
        <div className="column">
          <button
            className={`button is-fullwidth is-info is-rounded ${isSubmitting ? 'is-loading' : ''}`}
            type="submit"
            disabled={isSubmitting || !token}
          >
            送信
          </button>
        </div>
      </div>
      <Turnstile
        ref={turnstileRef}
        siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
        options={{ action: 'inquiry' }}
        onSuccess={setToken}
        onExpire={() => setToken('')}
        onError={() => setToken('')}
      />
    </form>
  )
}
