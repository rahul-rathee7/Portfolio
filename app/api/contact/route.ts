import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export const runtime = 'nodejs'

interface ContactPayload {
  name?: unknown
  email?: unknown
  topic?: unknown
  message?: unknown
  website?: unknown
}

const DEFAULT_RECIPIENT = 'ratheerahul602@gmail.com'
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function escapeHtml(input: string): string {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

function getConfiguredTransport() {
  const resendKey = process.env.RESEND_API_KEY?.trim()
  if (resendKey && !resendKey.includes('xxxx')) {
    return { mode: 'resend' as const, resendKey }
  }

  const smtpUser = (process.env.SMTP_USER || process.env.GMAIL_USER)?.trim()
  const smtpPass = (process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD)?.trim()
  if (
    smtpUser &&
    smtpPass &&
    !smtpPass.includes('your_16_char_gmail_app_password')
  ) {
    return { mode: 'smtp' as const, smtpUser, smtpPass }
  }

  const web3FormsKey = (
    process.env.WEB3FORMS_ACCESS_KEY || process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY
  )?.trim()
  if (web3FormsKey && !web3FormsKey.includes('your_')) {
    return { mode: 'web3forms' as const, web3FormsKey }
  }

  return { mode: 'none' as const }
}

function buildEmailContent(params: {
  name: string
  email: string
  topic: string
  message: string
  submittedAt: string
}) {
  const { name, email, topic, message, submittedAt } = params
  const subject = `Someone wants to connect with you — ${topic} (${name})`

  const text = [
    'Hi Rahul,',
    '',
    'Someone wants to connect with you from your portfolio contact form.',
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    `Topic: ${topic}`,
    `Submitted: ${submittedAt}`,
    '',
    'Message:',
    message,
    '',
    '---',
    'Reply directly to this email to respond to them.',
  ].join('\n')

  const safeName = escapeHtml(name)
  const safeEmail = escapeHtml(email)
  const safeTopic = escapeHtml(topic)
  const safeMessage = escapeHtml(message).replaceAll('\n', '<br />')
  const safeTime = escapeHtml(submittedAt)

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background:#F4F0E8; padding:32px 16px; color:#172C48;">
      <div style="max-width:600px; margin:0 auto; background:#FFFFFF; border:1px solid rgba(23,44,72,0.12); border-radius:20px; overflow:hidden;">
        <div style="background:#101B33; padding:24px 28px; color:#F4F0E8;">
          <div style="font-size:11px; font-weight:700; letter-spacing:2px; text-transform:uppercase; color:#C9F36A;">
            Portfolio Contact Notification
          </div>
          <h1 style="margin:8px 0 0; font-size:22px; line-height:1.25; color:#FFFFFF;">
            Someone wants to connect with you
          </h1>
        </div>
        <div style="padding:28px;">
          <p style="margin:0 0 20px; font-size:14px; line-height:1.6; color:#172C48;">
            A visitor submitted the contact form on your portfolio website. Their details are below:
          </p>
          <table style="width:100%; border-collapse:collapse; margin-bottom:22px; font-size:14px;">
            <tr>
              <td style="padding:10px 0; border-bottom:1px solid rgba(23,44,72,0.1); font-weight:700; width:110px; color:#526EF5;">Name</td>
              <td style="padding:10px 0; border-bottom:1px solid rgba(23,44,72,0.1); color:#172C48;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding:10px 0; border-bottom:1px solid rgba(23,44,72,0.1); font-weight:700; color:#526EF5;">Email</td>
              <td style="padding:10px 0; border-bottom:1px solid rgba(23,44,72,0.1); color:#172C48;">
                <a href="mailto:${safeEmail}" style="color:#172C48; text-decoration:underline;">${safeEmail}</a>
              </td>
            </tr>
            <tr>
              <td style="padding:10px 0; border-bottom:1px solid rgba(23,44,72,0.1); font-weight:700; color:#526EF5;">Topic</td>
              <td style="padding:10px 0; border-bottom:1px solid rgba(23,44,72,0.1); color:#172C48;">${safeTopic}</td>
            </tr>
            <tr>
              <td style="padding:10px 0; border-bottom:1px solid rgba(23,44,72,0.1); font-weight:700; color:#526EF5;">Time</td>
              <td style="padding:10px 0; border-bottom:1px solid rgba(23,44,72,0.1); color:#172C48;">${safeTime}</td>
            </tr>
          </table>
          <div style="background:#E8E5FF; border-radius:14px; padding:18px 20px;">
            <div style="font-size:11px; font-weight:700; letter-spacing:1.5px; text-transform:uppercase; color:#526EF5; margin-bottom:8px;">
              Message
            </div>
            <div style="font-size:14px; line-height:1.65; color:#172C48;">
              ${safeMessage}
            </div>
          </div>
          <p style="margin:20px 0 0; font-size:12px; color:#64748b;">
            Hit Reply in your inbox to respond directly to ${safeName} (${safeEmail}).
          </p>
        </div>
      </div>
    </div>
  `

  return { subject, text, html }
}

/**
 * Lets the client check which email transport is configured.
 * Web3Forms free-tier requires browser-originated requests (Cloudflare blocks server IPs),
 * so when mode === 'web3forms', the client submits directly to api.web3forms.com.
 */
export async function GET() {
  const transport = getConfiguredTransport()
  if (transport.mode === 'web3forms') {
    return NextResponse.json({
      configured: true,
      mode: 'web3forms',
      accessKey: transport.web3FormsKey,
    })
  }
  if (transport.mode === 'resend' || transport.mode === 'smtp') {
    return NextResponse.json({
      configured: true,
      mode: 'server',
    })
  }
  return NextResponse.json({
    configured: false,
    mode: 'none',
  })
}

export async function POST(request: Request) {
  let raw: ContactPayload
  try {
    raw = (await request.json()) as ContactPayload
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid JSON request body.' },
      { status: 400 }
    )
  }

  // Honeypot field check: silently accept if filled by bots without sending mail
  if (typeof raw.website === 'string' && raw.website.trim().length > 0) {
    return NextResponse.json({ ok: true })
  }

  const name = typeof raw.name === 'string' ? raw.name.trim() : ''
  const email = typeof raw.email === 'string' ? raw.email.trim() : ''
  const topic =
    typeof raw.topic === 'string' && raw.topic.trim().length > 0
      ? raw.topic.trim().slice(0, 120)
      : 'General Inquiry'
  const message = typeof raw.message === 'string' ? raw.message.trim() : ''

  if (name.length < 2 || name.length > 120) {
    return NextResponse.json(
      { ok: false, error: 'Please provide your name (2–120 characters).' },
      { status: 400 }
    )
  }

  if (!EMAIL_REGEX.test(email) || email.length > 200) {
    return NextResponse.json(
      { ok: false, error: 'Please provide a valid email address.' },
      { status: 400 }
    )
  }

  if (message.length < 10 || message.length > 4000) {
    return NextResponse.json(
      { ok: false, error: 'Please write a message between 10 and 4000 characters.' },
      { status: 400 }
    )
  }

  const recipient = process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_RECIPIENT
  const submittedAt = new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Kolkata',
  }).format(new Date())

  const { subject, text, html } = buildEmailContent({
    name,
    email,
    topic,
    message,
    submittedAt: `${submittedAt} IST`,
  })

  const transport = getConfiguredTransport()

  if (transport.mode === 'resend') {
    const fromAddress =
      process.env.RESEND_FROM_EMAIL?.trim() || 'Portfolio <onboarding@resend.dev>'

    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${transport.resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [recipient],
        reply_to: email,
        subject,
        text,
        html,
      }),
    })

    if (!resendRes.ok) {
      const detail = await resendRes.text().catch(() => '')
      console.error('Resend email error:', resendRes.status, detail)
      return NextResponse.json(
        { ok: false, error: 'Email provider rejected the message. Please try again.' },
        { status: 502 }
      )
    }

    return NextResponse.json({ ok: true, provider: 'resend' })
  }

  if (transport.mode === 'smtp') {
    const smtpHost = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com'
    const smtpPort = Number(process.env.SMTP_PORT || '465')
    const secure = process.env.SMTP_SECURE
      ? process.env.SMTP_SECURE === 'true'
      : smtpPort === 465

    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure,
        auth: {
          user: transport.smtpUser,
          pass: transport.smtpPass,
        },
      })

      await transporter.sendMail({
        from: `"Rahul Rathee Portfolio" <${transport.smtpUser}>`,
        to: recipient,
        replyTo: `"${name.replaceAll('"', '')}" <${email}>`,
        subject,
        text,
        html,
      })

      return NextResponse.json({ ok: true, provider: 'smtp' })
    } catch (error) {
      console.error('SMTP email delivery failed:', error)
      return NextResponse.json(
        {
          ok: false,
          error: 'Could not deliver message via SMTP. Please verify your SMTP credentials.',
        },
        { status: 502 }
      )
    }
  }

  if (transport.mode === 'web3forms') {
    // Instruct client to submit via browser so Cloudflare does not block server IPs
    return NextResponse.json({
      ok: false,
      code: 'USE_CLIENT_WEB3FORMS',
      accessKey: transport.web3FormsKey,
    })
  }

  return NextResponse.json({
    ok: false,
    code: 'EMAIL_NOT_CONFIGURED',
    error:
      'Server email credentials (SMTP_USER/SMTP_PASS, RESEND_API_KEY, or WEB3FORMS_ACCESS_KEY) are not configured yet.',
  })
}
