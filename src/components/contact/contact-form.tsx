'use client'

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { AlertCircle, Check, ChevronDown, Copy, Loader2, Mail, Send } from 'lucide-react'

import { copyText } from '@/components/copy-text'
import { timeoutSignal } from '@/components/timeout-signal'
import { Button, buttonClasses } from '@/components/ui/button'
import { useHydrated } from '@/components/use-hydrated'
import { site } from '@/lib/site'
import { cn } from '@/lib/utils'

import { clearDraft, FIELDS, mailtoHref, opener, readDraft, saveDraft, type Draft, type Topic } from './draft'

const TIMELINES = ['Just exploring', 'This quarter', 'This month', 'ASAP'] as const

const MAX = { name: 100, email: 200, company: 150, message: 5000 } as const
/** Long enough for a slow phone connection, short enough that a hung request ends. */
const SEND_TIMEOUT_MS = 20_000
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type Required = 'name' | 'email' | 'message'
type Errors = Partial<Record<Required, string>>
type Status = 'idle' | 'loading' | 'success' | 'error'

const REQUIRED: Required[] = ['name', 'email', 'message']

function validate(field: Required, raw: string) {
  const value = raw.trim()
  if (field === 'name') return value ? undefined : 'Tell me what to call you.'
  if (field === 'email') {
    if (!value) return 'I need an address to reply to.'
    return EMAIL.test(value) ? undefined : 'That email address looks wrong.'
  }
  return value ? undefined : 'A sentence or two about what you need is enough.'
}

type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement

const controlOf = (form: HTMLFormElement, name: string) => form.elements.namedItem(name) as Control

/** Read from the controls, not from FormData, which leaves disabled ones out. */
const typed = (form: HTMLFormElement): Draft => Object.fromEntries(FIELDS.map((field) => [field, controlOf(form, field).value]))

const control = cn(
  // The scroll margin keeps the label clear of the navbar when an invalid field is focused.
  'block w-full scroll-mt-12 rounded-xl border border-border bg-background px-4 text-[15px] text-foreground shadow-sm',
  'transition-[border-color,box-shadow] duration-200 placeholder:text-muted-foreground hover:border-foreground/25',
  'focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/20 focus-visible:outline-none',
  'aria-[invalid=true]:border-red-500/80 aria-[invalid=true]:focus:ring-red-500/20',
  'disabled:cursor-not-allowed disabled:opacity-60',
)

function Field({
  id,
  label,
  optional,
  error,
  children,
  footer,
  className,
}: {
  id: string
  label: string
  optional?: boolean
  error?: string
  children: ReactNode
  footer?: ReactNode
  className?: string
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-foreground">
        {label}
        {optional ? <span className="ml-1.5 font-normal text-muted-foreground">(optional)</span> : null}
      </label>
      {children}
      {error || footer ? (
        <div className="mt-2 flex items-start justify-between gap-4">
          {error ? (
            <p id={`${id}-error`} className="flex items-center gap-1.5 text-sm text-red-600 dark:text-red-400">
              <AlertCircle aria-hidden className="size-4 shrink-0" />
              {error}
            </p>
          ) : (
            <span />
          )}
          {footer}
        </div>
      ) : null}
    </div>
  )
}

/**
 * Contact form, posting straight from the browser to FormSubmit.
 *
 * It used to go through a Next.js route, but FormSubmit sits behind
 * Cloudflare and refuses requests from Vercel's servers, so every message
 * failed with a 502. A visitor's browser is let through, as it was before
 * the relay existed.
 *
 * Name, email and message are required; role and timeline are optional on
 * purpose. They cost the sender two seconds and tell me whether the message
 * needs a reply today or a reply eventually — which is the cheapest
 * qualification filter available without scaring people off.
 *
 * Validation runs on blur and on submit (not on every keystroke, which nags
 * people mid-word), and an error clears as soon as the field becomes valid.
 *
 * What is typed is kept for the tab (see `draft.ts`), and `topics` are the
 * projects whose case study can link here with the message already started.
 */
export function ContactForm({ topics }: { topics: Topic[] }) {
  const uid = useId()
  const ids = {
    name: `${uid}-name`,
    email: `${uid}-email`,
    company: `${uid}-company`,
    timeline: `${uid}-timeline`,
    message: `${uid}-message`,
    hint: `${uid}-message-hint`,
    submit: `${uid}-submit`,
  }

  const [status, setStatus] = useState<Status>('idle')
  const [serverError, setServerError] = useState('')
  const [sentTo, setSentTo] = useState('')
  const [copied, setCopied] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [messageLength, setMessageLength] = useState(0)
  const hydrated = useHydrated()
  const submitId = ids.submit
  const formRef = useRef<HTMLFormElement>(null)
  const successRef = useRef<HTMLDivElement>(null)
  /** What the message was started with. On its own it does not count as a message. */
  const openerRef = useRef('')

  // Put back a draft, or start the message for someone coming from a case study.
  // In an effect because both live in the browser only. A field the browser has
  // already restored, or that was filled before this ran, is left alone.
  useEffect(() => {
    const form = formRef.current
    if (!form) return
    openerRef.current = opener(window.location.search, topics)
    const draft = readDraft()
    for (const field of FIELDS) {
      const input = controlOf(form, field)
      if (!input.value) input.value = draft[field] ?? (field === 'message' ? openerRef.current : '')
    }
    setMessageLength(controlOf(form, 'message').value.length)
  }, [topics])

  // Move focus to the confirmation so keyboard and screen-reader users land on it
  // instead of on a submit button that no longer exists.
  useEffect(() => {
    if (status === 'success') successRef.current?.focus()
    // Disabling the button while sending dropped its focus: hand it back, so a
    // retry is one key press away. Leave focus alone if it has moved elsewhere.
    if (status === 'error' && document.activeElement === document.body) {
      document.getElementById(submitId)?.focus()
    }
  }, [status, submitId])

  function writeAnother() {
    flushSync(() => setStatus('idle'))
    document.getElementById(ids.name)?.focus()
  }

  const describedBy = (field: Required, extra?: string) =>
    [errors[field] ? `${ids[field]}-error` : null, extra].filter(Boolean).join(' ') || undefined

  /** `validate`, except that a message still holding only our own opening words is empty. */
  function check(field: Required, value: string) {
    const untouched = field === 'message' && value.trim() === openerRef.current.trim()
    return validate(field, untouched ? '' : value)
  }

  function remember(form: HTMLFormElement) {
    const draft = typed(form)
    if (draft.message?.trim() === openerRef.current.trim()) delete draft.message
    saveDraft(draft)
  }

  async function copyMessage() {
    setCopied(await copyText(formRef.current ? controlOf(formRef.current, 'message').value : ''))
  }

  function onBlur(field: Required, value: string) {
    // Passing through a message we started is not a mistake to point out yet.
    if (field === 'message' && openerRef.current && value === openerRef.current) return
    setErrors((prev) => ({ ...prev, [field]: check(field, value) }))
  }

  function onChange(field: Required, value: string) {
    if (field === 'message') setMessageLength(value.length)
    // Only re-check a field that is already showing an error, so it clears the
    // moment it becomes valid without flagging a field the user is still typing.
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: check(field, value) }))
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget

    const next: Errors = {}
    for (const field of REQUIRED) next[field] = check(field, controlOf(form, field).value)
    setErrors(next)
    const firstInvalid = REQUIRED.find((field) => next[field])
    if (firstInvalid) {
      document.getElementById(ids[firstInvalid])?.focus()
      return
    }

    // Read the fields before the loading state disables them: disabled
    // controls are left out of FormData.
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>
    const { _honey, ...fields } = data
    // A filled honeypot means a bot: show it the same success screen and send nothing.
    if (_honey) {
      setStatus('success')
      return
    }
    for (const key of Object.keys(fields)) {
      fields[key] = fields[key].trim()
      if (!fields[key]) delete fields[key]
    }

    setStatus('loading')
    setServerError('')
    setCopied(false)
    const signal = timeoutSignal(SEND_TIMEOUT_MS)
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${site.email}`, {
        method: 'POST',
        signal,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...fields,
          _subject: `New message from ${new URL(site.siteUrl).host}`,
          _template: 'table',
        }),
      })
      // FormSubmit reports most rejections as HTTP 200 with `success: "false"`,
      // so the status code alone would show lost messages as sent.
      const result = await response.json().catch(() => null)
      if (!response.ok || String(result?.success) !== 'true') {
        throw new Error('FormSubmit rejected the message')
      }
      clearDraft()
      openerRef.current = ''
      setSentTo(fields.email)
      setStatus('success')
      setMessageLength(0)
    } catch {
      // Own wording: the browser's ("Failed to fetch", "Load failed") means nothing to a visitor.
      setServerError(
        !navigator.onLine
          ? 'You are offline, so the message was not sent.'
          : signal.aborted
            ? 'This is taking too long, so your message may not have arrived.'
            : 'The message could not be sent.',
      )
      setStatus('error')
    }
  }

  const loading = status === 'loading'

  return (
    <>
      {/* Nobody should fill in a form that cannot be sent, so without JavaScript it gives way to the address. */}
      <noscript>
        <style>{'[data-contact-form]{display:none}'}</style>
        <p className="leading-relaxed text-foreground">
          The form needs JavaScript, which is off in this browser. Email{' '}
          <a href={`mailto:${site.email}`} className="font-medium underline underline-offset-4">
            {site.email}
          </a>{' '}
          instead: it reaches the same inbox.
        </p>
      </noscript>

      {/* Always mounted, so changes to it are announced. */}
      <p role="status" className="sr-only">
        {loading ? 'Sending your message…' : status === 'success' ? `Message sent. I'll reply within ${site.responseTime}.` : ''}
      </p>

      {status === 'success' ? (
        <div
          ref={successRef}
          tabIndex={-1}
          className="flex flex-col items-start gap-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 outline-none"
        >
          <span className="flex size-10 items-center justify-center rounded-full bg-emerald-500 text-white">
            <Check aria-hidden className="size-5" />
          </span>
          <div>
            <h3 className="text-lg font-semibold tracking-tight">Message sent</h3>
            {/* Showing the address is the last chance to spot a typo in it. */}
            <p className="mt-1 text-muted-foreground [overflow-wrap:anywhere]">
              Thanks. I&apos;ll reply {sentTo ? <>to <strong className="font-medium text-foreground">{sentTo}</strong> </> : null}
              within {site.responseTime}.
            </p>
          </div>
          <Button type="button" variant="secondary" size="sm" onClick={writeAnother}>
            Send another message
          </Button>
        </div>
      ) : (
        <form
          ref={formRef}
          onSubmit={submit}
          onChange={(e) => {
            remember(e.currentTarget)
            setCopied(false)
          }}
          noValidate
          aria-busy={loading}
          data-contact-form
          className="space-y-6"
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <Field id={ids.name} label="Name" error={errors.name}>
              <input
                id={ids.name}
                name="name"
                required
                maxLength={MAX.name}
                autoComplete="name"
                disabled={loading}
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={describedBy('name')}
                onBlur={(e) => onBlur('name', e.target.value)}
                onChange={(e) => onChange('name', e.target.value)}
                className={cn(control, 'h-12')}
              />
            </Field>
            <Field id={ids.email} label="Email" error={errors.email}>
              <input
                id={ids.email}
                name="email"
                type="email"
                inputMode="email"
                required
                maxLength={MAX.email}
                autoComplete="email"
                spellCheck={false}
                disabled={loading}
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={describedBy('email')}
                onBlur={(e) => onBlur('email', e.target.value)}
                onChange={(e) => onChange('email', e.target.value)}
                className={cn(control, 'h-12')}
              />
            </Field>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <Field id={ids.company} label="Company or role" optional>
              <input
                id={ids.company}
                name="company"
                maxLength={MAX.company}
                autoComplete="organization"
                disabled={loading}
                className={cn(control, 'h-12')}
              />
            </Field>
            <Field id={ids.timeline} label="Timeline" optional>
              <div className="relative">
                <select
                  id={ids.timeline}
                  name="timeline"
                  defaultValue=""
                  disabled={loading}
                  className={cn(control, 'h-12 appearance-none pr-10')}
                >
                  <option value="">Prefer not to say</option>
                  {TIMELINES.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden
                  className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                />
              </div>
            </Field>
          </div>

          <Field
            id={ids.message}
            label="What are you trying to achieve?"
            error={errors.message}
            footer={
              // Only worth showing once the limit is close enough to matter.
              messageLength > MAX.message * 0.8 ? (
                <span className="shrink-0 font-mono text-xs tabular-nums text-muted-foreground">
                  {messageLength.toLocaleString('en-US')}/{MAX.message.toLocaleString('en-US')}
                </span>
              ) : null
            }
          >
            <p id={ids.hint} className="sr-only">
              The outcome you want, what is blocking it, and any deadline.
            </p>
            <textarea
              id={ids.message}
              name="message"
              required
              rows={6}
              maxLength={MAX.message}
              disabled={loading}
              placeholder="The outcome you want, what is blocking it, anything already tried."
              aria-invalid={errors.message ? true : undefined}
              aria-describedby={describedBy('message', ids.hint)}
              onBlur={(e) => onBlur('message', e.target.value)}
              onChange={(e) => onChange('message', e.target.value)}
              className={cn(control, 'min-h-[9rem] resize-y py-3 leading-relaxed')}
            />
          </Field>

          {/* Honeypot: hidden from people, filled by naive bots, dropped in submit(). */}
          <input name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

          {status === 'error' ? (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-700 dark:text-red-300"
            >
              <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0" />
              <div>
                <p>{serverError} What you wrote is still here. Try again, or send it by email.</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a
                    href={`mailto:${site.email}`}
                    // Filled in at the click, so it carries any edit made since the failure.
                    onClick={(e) => {
                      if (formRef.current) e.currentTarget.href = mailtoHref(typed(formRef.current))
                    }}
                    className={buttonClasses({ variant: 'secondary', size: 'sm' })}
                  >
                    <Mail aria-hidden />
                    Email it instead
                  </a>
                  <Button type="button" variant="secondary" size="sm" onClick={copyMessage}>
                    {copied ? <Check aria-hidden /> : <Copy aria-hidden />}
                    {copied ? 'Copied' : 'Copy message'}
                  </Button>
                </div>
              </div>
            </div>
          ) : null}

          <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
            {/* Until submit() is attached, the browser would send the form itself: a GET that loses the
                message and puts it in the URL. A disabled submit button also blocks the Enter key. */}
            <Button id={ids.submit} type="submit" size="lg" disabled={loading || !hydrated} className="w-full sm:w-auto">
              {loading ? <Loader2 aria-hidden className="animate-spin" /> : <Send aria-hidden />}
              {loading ? 'Sending…' : status === 'error' ? 'Try again' : 'Send message'}
            </Button>
            <p className="text-sm text-muted-foreground">
              Or email{' '}
              <a
                href={`mailto:${site.email}`}
                className="inline-block py-1 font-mono text-[13px] text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-brand-ink hover:decoration-brand-ink"
              >
                {site.email}
              </a>
            </p>
          </div>
        </form>
      )}
    </>
  )
}
