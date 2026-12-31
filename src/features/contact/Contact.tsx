import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ValidationError, useForm } from '@formspree/react'
import ArrowButton from '../../components/ArrowButton/ArrowButton'
import { profile } from '../../data/profile'
import './Contact.css'

const submissionWindow = 24 * 60 * 60 * 1000
const submissionStorageKey = 'portfolio-contact-submissions'

type ContactFields = Record<string, string> & {
  name: string
  email: string
  project: string
  details: string
}

function getRecentSubmissions(now: number): number[] {
  const stored = window.localStorage.getItem(submissionStorageKey)
  if (stored === null) return []

  let timestamps: unknown
  try {
    timestamps = JSON.parse(stored)
  } catch {
    throw new Error('Unable to verify your submission limit. Please enable browser storage and try again.')
  }

  if (!Array.isArray(timestamps) || !timestamps.every((value) => typeof value === 'number' && Number.isFinite(value))) {
    throw new Error('Unable to verify your submission limit. Please enable browser storage and try again.')
  }

  return timestamps
    .filter((timestamp): timestamp is number => timestamp <= now && now - timestamp < submissionWindow)
    .sort((first, second) => first - second)
}

function getRepeatedCharacterMessage(value: string): string | null {
  if (/(\p{L})\1{3,}/iu.test(value)) {
    return 'Avoid repeating the same letter more than 3 times in a row.'
  }
  if (/[^\p{L}\p{N}\s]{6,}/u.test(value)) {
    return 'Avoid using more than 5 special characters in a row.'
  }
  if (/\d{6,}/u.test(value)) {
    return 'Avoid using more than 5 numbers in a row.'
  }
  return null
}

function formatWait(until: number, now: number): string {
  const minutes = Math.max(1, Math.ceil((until - now) / 60_000))
  if (minutes < 60) return `${minutes} minute${minutes === 1 ? '' : 's'}`
  const hours = Math.ceil(minutes / 60)
  return `${hours} hour${hours === 1 ? '' : 's'}`
}

export default function Contact() {
  const [state, handleSubmit] = useForm<ContactFields>(profile.formspreeId)
  const [now, setNow] = useState(() => Date.now())
  const [blockedUntil, setBlockedUntil] = useState(0)
  const [clientError, setClientError] = useState('')
  const pendingRef = useRef(false)
  const recordedSuccessRef = useRef(false)

  useEffect(() => {
    function refreshLimit() {
      const currentTime = Date.now()
      setNow(currentTime)
      try {
        const recent = getRecentSubmissions(currentTime)
        setBlockedUntil(recent.length >= 3 ? recent[0] + submissionWindow : 0)
      } catch (error) {
        setClientError(error instanceof Error ? error.message : 'Unable to verify your submission limit.')
      }
    }

    refreshLimit()
    const timer = window.setInterval(refreshLimit, 60_000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    if (!state.succeeded || recordedSuccessRef.current) return

    recordedSuccessRef.current = true
    const currentTime = Date.now()
    try {
      const recent = getRecentSubmissions(currentTime)
      const updated = [...recent, currentTime]
      window.localStorage.setItem(submissionStorageKey, JSON.stringify(updated))
    } catch (error) {
      const message =
        error instanceof Error
          ? `Your message was sent, but the local submission limit could not be saved: ${error.message}`
          : 'Your message was sent, but the local submission limit could not be saved.'
      const notification = window.setTimeout(() => setClientError(message), 0)
      return () => window.clearTimeout(notification)
    }
  }, [state.succeeded])

  async function submitContactForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pendingRef.current || state.submitting) return

    const form = event.currentTarget
    if (!form.reportValidity()) return

    for (const name of ['name', 'project', 'details']) {
      const field = form.elements.namedItem(name)
      if (!(field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement)) continue

      field.setCustomValidity('')
      const validationMessage = getRepeatedCharacterMessage(field.value)
      if (validationMessage) {
        field.setCustomValidity(validationMessage)
        field.reportValidity()
        return
      }
    }

    const currentTime = Date.now()
    let recent: number[]
    try {
      recent = getRecentSubmissions(currentTime)
      window.localStorage.setItem(submissionStorageKey, JSON.stringify(recent))
    } catch (error) {
      setClientError(error instanceof Error ? error.message : 'Unable to verify your submission limit.')
      return
    }

    if (recent.length >= 3) {
      setNow(currentTime)
      setBlockedUntil(recent[0] + submissionWindow)
      return
    }

    setClientError('')
    pendingRef.current = true
    try {
      await handleSubmit(event)
    } finally {
      pendingRef.current = false
    }
  }

  const isRateLimited = blockedUntil > now

  return (
    <section className="contact" id="contact">
      <div>
        <h2>Let's create something</h2>
        <p>How about we make that idea or dream into a reality?</p>
      </div>

      {state.succeeded ? (
        <div>
          <p className="contact__note" role="status">This is the beginning of a great adventure. I shall return with haste.</p>
          {clientError && <p className="contact__note" role="alert">{clientError}</p>}
        </div>
      ) : (
        <form className="contact__form" onSubmit={submitContactForm}>
          <ValidationError<ContactFields> className="contact__note contact__wide" errors={state.errors} />
          {clientError && <p className="contact__note contact__wide" role="alert">{clientError}</p>}
          {isRateLimited && (
            <p className="contact__note contact__wide" role="status">
              Do not fret for I will return listen to you requests. Now go on about your day and await for call {formatWait(blockedUntil, now)}.
            </p>
          )}
          <label>
            Full name
            <input name="name" autoComplete="name" required onChange={(event) => event.currentTarget.setCustomValidity('')} />
            <ValidationError<ContactFields> className="contact__field-error" field="name" errors={state.errors} />
          </label>
          <label>
            Email address
            <input name="email" type="email" autoComplete="email" required onChange={(event) => event.currentTarget.setCustomValidity('')} />
            <ValidationError<ContactFields> className="contact__field-error" field="email" errors={state.errors} />
          </label>
          <label className="contact__wide">
            Project name
            <input name="project" required onChange={(event) => event.currentTarget.setCustomValidity('')} />
            <ValidationError<ContactFields> className="contact__field-error" field="project" errors={state.errors} />
          </label>
          <label className="contact__wide">
            Project details
            <textarea name="details" rows={5} required onChange={(event) => event.currentTarget.setCustomValidity('')} />
            <ValidationError<ContactFields> className="contact__field-error" field="details" errors={state.errors} />
          </label>
          <div className="contact__wide">
            <ArrowButton
              label={state.submitting ? 'Sending...' : 'Send message'}
              type="submit"
              disabled={state.submitting || isRateLimited}
            />
          </div>
        </form>
      )}
    </section>
  )
}
