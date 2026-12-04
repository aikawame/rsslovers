import { createTransport } from 'nodemailer'
import { Resend } from 'resend'

type MailParams = {
  from: string
  to: string
  replyTo?: string
  subject: string
  text: string
}

export async function sendMail(params: MailParams) {
  if (process.env.NODE_ENV === 'production') {
    return await sendViaResend(params)
  }

  return await sendViaLocalSmtp(params)
}

async function sendViaResend(params: MailParams) {
  const resend = new Resend(process.env.RESEND_API_KEY)
  return await resend.emails.send(params)
}

async function sendViaLocalSmtp(params: MailParams) {
  try {
    const transporter = createTransport({
      host: 'mail',
      port: 465,
      secure: false
    })

    await transporter.sendMail(params)

    return {
      data: { id: crypto.randomUUID() },
      error: null
    }
  } catch (error) {
    return {
      data: null,
      error: {
        name: 'local_smtp_error',
        message: error instanceof Error ? error.message : 'メール送信に失敗しました。'
      }
    }
  }
}
