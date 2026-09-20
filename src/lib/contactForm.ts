/** Pure validation for the contact form — no React, easy to unit test. */

export interface ContactValues {
  name: string
  email: string
  message: string
}

export type ContactField = keyof ContactValues

export type ContactErrorCode =
  | 'nameRequired'
  | 'emailRequired'
  | 'emailInvalid'
  | 'messageRequired'
  | 'messageShort'

export type ContactErrors = Partial<Record<ContactField, ContactErrorCode>>

export const MESSAGE_MIN_LENGTH = 10

// Deliberately loose: "something@something.tld". Strict RFC regexes reject real addresses.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {}
  if (values.name.trim() === '') errors.name = 'nameRequired'

  const email = values.email.trim()
  if (email === '') errors.email = 'emailRequired'
  else if (!EMAIL_PATTERN.test(email)) errors.email = 'emailInvalid'

  const message = values.message.trim()
  if (message === '') errors.message = 'messageRequired'
  else if (message.length < MESSAGE_MIN_LENGTH) errors.message = 'messageShort'

  return errors
}

export function formspreeEndpoint(id: string): string {
  return `https://formspree.io/f/${id}`
}
