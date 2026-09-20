import { useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/Button'
import {
  formspreeEndpoint,
  MESSAGE_MIN_LENGTH,
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactValues,
} from '@/lib/contactForm'

type Status = 'idle' | 'submitting' | 'success' | 'error'

const EMPTY: ContactValues = { name: '', email: '', message: '' }

interface ContactFormProps {
  formspreeId: string
}

export function ContactForm({ formspreeId }: ContactFormProps) {
  const { t } = useTranslation()
  const baseId = useId()
  const [values, setValues] = useState<ContactValues>(EMPTY)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const honeypotRef = useRef<HTMLInputElement>(null)
  const fieldRefs = useRef<Partial<Record<ContactField, HTMLInputElement | HTMLTextAreaElement | null>>>({})

  const fieldId = (field: ContactField) => `${baseId}-${field}`
  const errorId = (field: ContactField) => `${baseId}-${field}-erro`

  const update = (field: ContactField) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [field]: e.target.value }))
    // Clear the field's error as soon as the user starts fixing it.
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    const nextErrors = validateContact(values)
    setErrors(nextErrors)
    const firstInvalid = (['name', 'email', 'message'] as const).find((f) => nextErrors[f])
    if (firstInvalid) {
      fieldRefs.current[firstInvalid]?.focus()
      return
    }

    // Honeypot filled → a bot. Pretend it worked; send nothing.
    if (honeypotRef.current?.value) {
      setStatus('success')
      return
    }

    setStatus('submitting')
    try {
      const res = await fetch(formspreeEndpoint(formspreeId), {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(), // Formspree uses this field as reply-to
          message: values.message.trim(),
          _subject: t('contact.form.subject', { name: values.name.trim() }),
        }),
      })
      if (!res.ok) throw new Error(`Formspree responded ${res.status}`)
      setStatus('success')
      setValues(EMPTY)
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div role="status" className="border border-line bg-surface p-5 font-mono text-sm">
        <p className="text-ink">
          <span aria-hidden="true" className="mr-2 text-success">
            ✓
          </span>
          {t('contact.form.success')}
        </p>
        <Button variant="secondary" className="mt-4" onClick={() => setStatus('idle')}>
          {t('contact.form.sendAnother')}
        </Button>
      </div>
    )
  }

  const submitting = status === 'submitting'
  const inputClass =
    'w-full border border-line-strong bg-canvas px-3 py-2 text-ink transition-colors placeholder:text-ink-subtle focus:border-accent aria-invalid:border-danger'

  return (
    <form onSubmit={handleSubmit} noValidate aria-busy={submitting} className="relative grid gap-5">
      <fieldset disabled={submitting} className="grid gap-5 disabled:opacity-70">
        <legend className="sr-only">{t('contact.form.legend')}</legend>

        <Field
          id={fieldId('name')}
          label={t('contact.form.name')}
          required={t('contact.form.required')}
          error={errors.name ? t(`contact.form.errors.${errors.name}`) : null}
          errorId={errorId('name')}
        >
          <input
            ref={(el) => {
              fieldRefs.current.name = el
            }}
            id={fieldId('name')}
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={update('name')}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? errorId('name') : undefined}
            className={inputClass}
          />
        </Field>

        <Field
          id={fieldId('email')}
          label={t('contact.form.email')}
          required={t('contact.form.required')}
          error={errors.email ? t(`contact.form.errors.${errors.email}`) : null}
          errorId={errorId('email')}
        >
          <input
            ref={(el) => {
              fieldRefs.current.email = el
            }}
            id={fieldId('email')}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            value={values.email}
            onChange={update('email')}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? errorId('email') : undefined}
            className={inputClass}
          />
        </Field>

        <Field
          id={fieldId('message')}
          label={t('contact.form.message')}
          required={t('contact.form.required')}
          error={
            errors.message ? t(`contact.form.errors.${errors.message}`, { min: MESSAGE_MIN_LENGTH }) : null
          }
          errorId={errorId('message')}
        >
          <textarea
            ref={(el) => {
              fieldRefs.current.message = el
            }}
            id={fieldId('message')}
            name="message"
            rows={5}
            required
            minLength={MESSAGE_MIN_LENGTH}
            value={values.message}
            onChange={update('message')}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? errorId('message') : undefined}
            className={`${inputClass} resize-y`}
          />
        </Field>

        {/* Honeypot: invisible to people, tempting to bots. Formspree drops submissions with _gotcha set. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor={`${baseId}-gotcha`}>Website</label>
          <input ref={honeypotRef} id={`${baseId}-gotcha`} name="_gotcha" type="text" tabIndex={-1} autoComplete="off" />
        </div>
      </fieldset>

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={submitting}>
          {submitting ? t('contact.form.submitting') : t('contact.form.submit')}
        </Button>
        {/* Live region is always mounted so the announcement is not missed. */}
        <p role="alert" className="font-mono text-sm text-danger">
          {status === 'error' ? t('contact.form.failure') : null}
        </p>
      </div>
    </form>
  )
}

interface FieldProps {
  id: string
  label: string
  required: string
  error: string | null
  errorId: string
  children: ReactNode
}

function Field({ id, label, required, error, errorId, children }: FieldProps) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="flex items-baseline justify-between font-mono text-sm text-ink-muted">
        {label}
        <span className="text-xs text-ink-subtle">
          <span aria-hidden="true" className="text-accent">
            *{' '}
          </span>
          {required}
        </span>
      </label>
      {children}
      {error && (
        <p id={errorId} className="font-mono text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  )
}
