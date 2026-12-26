# contact

## Overview

Components for the contact page: the hero, a client-side enquiry form that posts from the browser to FormSubmit, a sidebar with booking, social and engagement details, and a copy-email button. All values about the person (email, booking URL, socials, response time, engagements) come from `site` in `@/lib/site`.

## Interface

- `ContactHero()`: hero section with no props. `<Aurora maxOffset={14}>` wraps only the two `.aurora` glow layers; the eyebrow, heading, `site.availability.detail` and `AvailabilityBadge` sit in a sibling `div.container`. Server component. `[contact-hero.tsx:ContactHero]`
- `ContactForm({ topics: Topic[] })`: enquiry form. `topics` are the projects `/contact?about=<slug>` can name. Client component (`'use client'`). `[contact-form.tsx:ContactForm]`
- `readDraft`, `saveDraft`, `clearDraft`, `opener(search, topics)`, `mailtoHref(draft)`, `FIELDS` and the types `Draft` and `Topic`: the form's logic that needs no React. `[draft.ts:readDraft]`
- `ContactAside()`: sidebar with no props, showing booking, a "Good fit" list, social links and `CopyEmail`. Server component. `[contact-aside.tsx:ContactAside]`
- `CopyEmail()`: button that copies `site.email`, with no props. Client component. `[copy-email.tsx:CopyEmail]`
- All exports are named; there are no default exports.

## Invariants

- Required fields are `['name', 'email', 'message']`. `company` and `timeline` are optional. `[contact-form.tsx:REQUIRED]`
- Maximum lengths are `{ name: 100, email: 200, company: 150, message: 5000 }`, applied as `maxLength`. `[contact-form.tsx:MAX]`
- Email is checked against `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`. `[contact-form.tsx:EMAIL]`
- The timeline options are `['Just exploring', 'This quarter', 'This month', 'ASAP']`, plus an empty "Prefer not to say" option. `[contact-form.tsx:TIMELINES]`
- `validate` trims the value before checking it. Validation runs on blur and on submit. `onChange` re-validates a field only if it already shows an error. On a failed submit, focus moves to the first invalid field. `[contact-form.tsx:validate]` `[contact-form.tsx:ContactForm]`
- Honeypot: the `_honey` check runs only after every required field passes validation. If it is filled at that point, the form shows the success state and sends nothing. `[contact-form.tsx:ContactForm]`
- Before sending, every field is trimmed and empty fields are dropped. `[contact-form.tsx:ContactForm]`
- A send counts as successful only when `response.ok` and `String(result?.success) === 'true'`. The code comments that FormSubmit reports most rejections as HTTP 200 with `success: "false"`. `[contact-form.tsx:ContactForm]`
- A send is aborted after `SEND_TIMEOUT_MS = 20_000`. Failures show our own wording, never the browser's error text, and the form stays mounted with what was typed. The error offers a prefilled email (`mailtoHref`, which leaves the message out when the link would pass 1900 characters) and a button that copies the message. Leaving the page does not abort the send. `[contact-form.tsx:SEND_TIMEOUT_MS]` `[contact-form.tsx:ContactForm]`
- `Status` is `'idle' | 'loading' | 'success' | 'error'`. Inputs are disabled while the status is `'loading'`. `[contact-form.tsx:Status]`
- The submit button is also disabled until hydration (`useHydrated`), so the browser never submits the form itself. Without JavaScript a `<noscript>` style hides the form (`data-contact-form`) and a note gives the email address. `[contact-form.tsx:ContactForm]`
- What is typed is saved on every change and put back on mount, into empty fields only. It is cleared once a message is sent. `[draft.ts:saveDraft]` `[contact-form.tsx:ContactForm]`
- With `?about=<slug>` the message starts with `I read about <title>. `. On its own that counts as an empty message and is not saved as a draft. `[draft.ts:opener]` `[contact-form.tsx:ContactForm]`
- `ContactAside` renders the booking block only when `site.booking` is truthy. `[contact-aside.tsx:ContactAside]`
- The "copied" state resets after 2000 ms. `[copy-email.tsx:CopyEmail]`

## Side Effects

- Network: `POST https://formsubmit.co/ajax/${site.email}` with headers `Content-Type: application/json` and `Accept: application/json`. The JSON body holds the non-empty fields plus `_subject: "New message from <host of site.siteUrl>"` and `_template: 'table'`. The request is sent from the browser; this file reads no env var. `[contact-form.tsx:ContactForm]`
- Storage: `sessionStorage` key `contact-draft`, gone when the tab closes. Blocked storage is ignored. `[draft.ts:KEY]`
- Clipboard: "Copy message" writes the message through `copyText`. `[contact-form.tsx:ContactForm]`
- Focus: moves focus to the success message when the status becomes `'success'`, back to the submit button on `'error'` if focus was lost, and to the name field after "Send another message". `[contact-form.tsx:ContactForm]`
- Clipboard: `copyText(site.email)` (`../copy-text.ts`). If that fails, it sets `window.location.href = mailto:${site.email}`. `[copy-email.tsx:CopyEmail]`
- Timer: a 2000 ms `setTimeout`, cleared on unmount. `[copy-email.tsx:CopyEmail]`
- External links open with `target="_blank" rel="noopener noreferrer"`. `[contact-aside.tsx:ContactAside]`

## Verification

- Run: `pnpm exec vitest run src/components/contact`, then `pnpm verify`. To try sending in a browser, intercept `formsubmit.co` first: a real submission emails Marco.
