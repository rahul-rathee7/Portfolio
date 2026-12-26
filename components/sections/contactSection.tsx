'use client'

import { useState, type FormEvent } from 'react'
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import { CONTACT_CONTENT, SITE_CONFIG } from '@/lib/portfolio-data'
import { MagneticElement } from '@/components/ui/MagneticElement'
import { cn } from '@/lib/utils'

interface FormValues {
  name: string
  email: string
  topic: string
  message: string
  website: string
}

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'sent' }
  | { status: 'fallback_mailto'; mailtoUrl: string; summaryText: string }
  | { status: 'error'; message: string }

export function ContactSection() {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    topic: 'Backend / AI Engineering Role',
    message: '',
    website: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' })
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedDraft, setCopiedDraft] = useState(false)

  const validate = (): FormErrors => {
    const next: FormErrors = {}
    if (values.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).'
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailPattern.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (values.message.trim().length < 10) {
      next.message = 'Please share a brief note (at least 10 characters).'
    }
    return next
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2200)
    } catch {
      // Ignore if clipboard unavailable
    }
  }

  const handleCopyDraft = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedDraft(true)
      window.setTimeout(() => setCopiedDraft(false), 2200)
    } catch {
      // Ignore if clipboard unavailable
    }
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitState({ status: 'submitting' })

    const subject = `Someone wants to connect with you — ${values.topic} (${values.name.trim()})`
    const body = `Hi Rahul,\n\nName: ${values.name.trim()}\nEmail: ${values.email.trim()}\nTopic: ${values.topic}\n\n${values.message.trim()}`
    const mailtoUrl = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    const summaryText = `To: ${SITE_CONFIG.email}\nSubject: ${subject}\n\n${body}`

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean
        code?: string
        accessKey?: string
        error?: string
      }

      if (res.ok && data.ok) {
        setSubmitState({ status: 'sent' })
        setValues({
          name: '',
          email: '',
          topic: 'Backend / AI Engineering Role',
          message: '',
          website: '',
        })
        return
      }

      // Web3Forms free tier requires browser-originated requests
      if (data.code === 'USE_CLIENT_WEB3FORMS' && data.accessKey) {
        const w3Res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: data.accessKey,
            subject,
            from_name: `${values.name.trim()} (Portfolio Contact)`,
            replyto: values.email.trim(),
            name: values.name.trim(),
            email: values.email.trim(),
            topic: values.topic,
            notification: 'Someone wants to connect with you from your portfolio website.',
            message: values.message.trim(),
          }),
        })

        const w3Data = (await w3Res.json().catch(() => ({}))) as {
          success?: boolean
          message?: string
        }

        if (w3Res.ok && w3Data.success) {
          setSubmitState({ status: 'sent' })
          setValues({
            name: '',
            email: '',
            topic: 'Backend / AI Engineering Role',
            message: '',
            website: '',
          })
          return
        }

        setSubmitState({
          status: 'error',
          message:
            w3Data.message ||
            'Email service could not send the message. Please email ratheerahul602@gmail.com directly.',
        })
        return
      }

      if (data.code === 'EMAIL_NOT_CONFIGURED') {
        setSubmitState({
          status: 'fallback_mailto',
          mailtoUrl,
          summaryText,
        })
        return
      }

      setSubmitState({
        status: 'error',
        message:
          data.error ||
          'Unable to send your message right now. Please email ratheerahul602@gmail.com directly.',
      })
    } catch {
      setSubmitState({
        status: 'fallback_mailto',
        mailtoUrl,
        summaryText,
      })
    }
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#101B33] py-24 text-[#F4F0E8] sm:py-32"
    >
      <div aria-hidden="true" className="bg-navy-grid pointer-events-none absolute inset-0 opacity-70" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Immersive Editorial Column */}
          <div className="lg:col-span-6" data-reveal>
            <div className="mb-3 font-grotesk text-xs font-bold tracking-[0.22em] text-[#C9F36A] uppercase">
              06 / Contact
            </div>
            <h2 className="font-display text-4xl leading-[1.05] font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
              {CONTACT_CONTENT.headingLine1}
              <span className="mt-2 block text-[#C9F36A]">
                {CONTACT_CONTENT.headingLine2}
              </span>
            </h2>

            <p className="font-editorial mt-6 max-w-lg text-base leading-relaxed text-[#E8E5FF]/80">
              {CONTACT_CONTENT.description}
            </p>

            {/* Clean Contact Directory */}
            <div className="mt-10 divide-y divide-[#E8E5FF]/15 border-t border-b border-[#E8E5FF]/15">
              <div className="flex flex-wrap items-center justify-between gap-3 py-4">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center gap-3.5 text-white transition-colors hover:text-[#C9F36A]"
                >
                  <Mail className="h-4 w-4 text-[#526EF5]" />
                  <span className="font-grotesk text-sm font-semibold sm:text-base">
                    {SITE_CONFIG.email}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E5FF]/20 bg-[#172C48] px-3.5 py-1.5 font-grotesk text-xs font-bold text-[#F4F0E8] transition-colors hover:border-[#C9F36A] hover:text-[#C9F36A]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#C9F36A]" />
                      <span className="text-[#C9F36A]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 py-4 sm:grid-cols-2">
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-xl bg-[#172C48]/60 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#526EF5]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Linkedin className="h-4 w-4 text-[#C9F36A]" />
                    LinkedIn · rahul-rathee7
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-70" />
                </a>

                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-xl bg-[#172C48]/60 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#526EF5]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Github className="h-4 w-4 text-[#C9F36A]" />
                    GitHub · rahul-rathee7
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-70" />
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 py-4 text-sm text-[#E8E5FF]/85">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2 font-grotesk font-semibold hover:text-[#C9F36A]"
                >
                  <Phone className="h-4 w-4 text-[#526EF5]" />
                  <span>{SITE_CONFIG.phone}</span>
                </a>
                <span className="inline-flex items-center gap-2 font-grotesk font-semibold">
                  <MapPin className="h-4 w-4 text-[#C9F36A]" />
                  <span>{SITE_CONFIG.cityLocation}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right White Editorial Contact Form */}
          <div className="lg:col-span-6" data-reveal>
            <div className="rounded-[2rem] bg-white p-6 text-[#172C48] shadow-2xl sm:p-9">
              <div className="mb-6 flex items-center justify-between border-b border-[#172C48]/10 pb-4">
                <div>
                  <div className="font-grotesk text-[11px] font-bold tracking-[0.18em] text-[#526EF5] uppercase">
                    Direct Message
                  </div>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#172C48]">
                    Start a Conversation
                  </h3>
                </div>
                <span className="rounded-full bg-[#E8E5FF] px-3 py-1 font-grotesk text-[11px] font-bold text-[#172C48]">
                  Direct Email
                </span>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Honeypot anti-spam field */}
                <input
                  type="text"
                  name="website"
                  value={values.website}
                  onChange={(e) => setValues({ ...values, website: e.target.value })}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block font-grotesk text-[11px] font-bold tracking-[0.14em] text-[#172C48]/75 uppercase"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={values.name}
                      onChange={(e) => {
                        setValues({ ...values, name: e.target.value })
                        if (errors.name) setErrors({ ...errors, name: undefined })
                      }}
                      placeholder="Alex Mercer"
                      aria-invalid={Boolean(errors.name)}
                      className={cn(
                        'w-full rounded-xl border bg-[#F4F0E8]/60 px-4 py-3 text-sm text-[#172C48] placeholder:text-[#172C48]/40 transition-all focus:bg-white focus:outline-none focus:ring-2',
                        errors.name
                          ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                          : 'border-[#172C48]/15 focus:border-[#526EF5] focus:ring-[#526EF5]/20'
                      )}
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block font-grotesk text-[11px] font-bold tracking-[0.14em] text-[#172C48]/75 uppercase"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={values.email}
                      onChange={(e) => {
                        setValues({ ...values, email: e.target.value })
                        if (errors.email) setErrors({ ...errors, email: undefined })
                      }}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                      className={cn(
                        'w-full rounded-xl border bg-[#F4F0E8]/60 px-4 py-3 text-sm text-[#172C48] placeholder:text-[#172C48]/40 transition-all focus:bg-white focus:outline-none focus:ring-2',
                        errors.email
                          ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                          : 'border-[#172C48]/15 focus:border-[#526EF5] focus:ring-[#526EF5]/20'
                      )}
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="mb-2 block font-grotesk text-[11px] font-bold tracking-[0.14em] text-[#172C48]/75 uppercase"
                  >
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={values.topic}
                    onChange={(e) => setValues({ ...values, topic: e.target.value })}
                    className="w-full rounded-xl border border-[#172C48]/15 bg-[#F4F0E8]/60 px-4 py-3 text-sm font-medium text-[#172C48] transition-all focus:border-[#526EF5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#526EF5]/20"
                  >
                    <option value="Backend / AI Engineering Role">Backend / AI Engineering Role</option>
                    <option value="RAG & LLM System Architecture">RAG &amp; LLM System Architecture</option>
                    <option value="Technical Collaboration">Technical Collaboration</option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block font-grotesk text-[11px] font-bold tracking-[0.14em] text-[#172C48]/75 uppercase"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => {
                      setValues({ ...values, message: e.target.value })
                      if (errors.message) setErrors({ ...errors, message: undefined })
                    }}
                    placeholder="Share details about the problem, system requirements, or engineering opportunity..."
                    aria-invalid={Boolean(errors.message)}
                    className={cn(
                      'w-full resize-none rounded-xl border bg-[#F4F0E8]/60 px-4 py-3 text-sm text-[#172C48] placeholder:text-[#172C48]/40 transition-all focus:bg-white focus:outline-none focus:ring-2',
                      errors.message
                        ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                        : 'border-[#172C48]/15 focus:border-[#526EF5] focus:ring-[#526EF5]/20'
                    )}
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <p className="font-grotesk text-xs font-medium text-[#172C48]/65">
                    Delivered directly to{' '}
                    <span className="font-bold text-[#172C48]">{SITE_CONFIG.email}</span>
                  </p>

                  <MagneticElement strength={0.18}>
                    <button
                      type="submit"
                      disabled={submitState.status === 'submitting'}
                      className="inline-flex items-center gap-2.5 rounded-full bg-[#526EF5] px-6 py-3 font-grotesk text-xs font-bold tracking-wider text-white uppercase shadow-[0_14px_30px_-10px_rgba(82,110,245,0.5)] transition-all hover:bg-[#3F5AE0] active:scale-[0.98] disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172C48]"
                    >
                      <Send className="h-4 w-4 text-[#C9F36A]" />
                      <span>
                        {submitState.status === 'submitting'
                          ? 'Sending Message...'
                          : 'Send Message'}
                      </span>
                    </button>
                  </MagneticElement>
                </div>

                {submitState.status === 'sent' && (
                  <div
                    role="status"
                    className="flex items-start gap-3 rounded-2xl border border-emerald-500/35 bg-emerald-50 p-4 text-sm font-medium text-emerald-950"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    <div>
                      <p className="font-bold">Message sent!</p>
                      <p className="mt-0.5 text-xs text-emerald-800">
                        Rahul has been notified at {SITE_CONFIG.email} that you want to connect.
                      </p>
                    </div>
                  </div>
                )}

                {submitState.status === 'fallback_mailto' && (
                  <div
                    role="status"
                    className="rounded-2xl border border-[#526EF5]/30 bg-[#E8E5FF] p-4 text-sm text-[#172C48]"
                  >
                    <p className="font-semibold">
                      Direct server email transport isn&apos;t configured in this environment yet — send via your mail app or copy your message below:
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      <a
                        href={submitState.mailtoUrl}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#526EF5] px-4 py-1.5 font-grotesk text-xs font-bold text-white hover:bg-[#3F5AE0]"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        Open Mail App
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopyDraft(submitState.summaryText)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 font-grotesk text-xs font-bold text-[#172C48] hover:bg-[#C9F36A]"
                      >
                        {copiedDraft ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-600" />
                            Copied Message
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copy Formatted Message
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}

                {submitState.status === 'error' && (
                  <div
                    role="alert"
                    className="rounded-2xl border border-rose-500/30 bg-rose-50 p-4 text-sm font-medium text-rose-900"
                  >
                    {submitState.message}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
