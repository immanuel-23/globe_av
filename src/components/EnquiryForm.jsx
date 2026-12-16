import { useState } from 'react'
import { Send } from 'lucide-react'
import Button from './Button'
import { buildWhatsAppEnquiryUrl, contact } from '../data/content'

const initial = { name: '', phone: '', requirement: '' }

export default function EnquiryForm() {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    const phoneDigits = form.phone.replace(/\D/g, '')
    if (phoneDigits.length < 10 || phoneDigits.length > 15) next.phone = 'Enter a valid phone number (10–15 digits).'
    if (!form.requirement.trim()) next.requirement = 'Please describe your requirement.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    const url = buildWhatsAppEnquiryUrl(form)
    // Direct navigation opens the WhatsApp app (mobile) or WhatsApp Web (desktop) without pop-up blockers.
    window.location.assign(url)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <FormField label="Name" id="enquiry-name" error={errors.name}>
        <input
          id="enquiry-name"
          type="text"
          autoComplete="name"
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          className="field-input"
          placeholder="Your name"
        />
      </FormField>
      <FormField label="Phone" id="enquiry-phone" error={errors.phone}>
        <input
          id="enquiry-phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          value={form.phone}
          onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
          className="field-input"
          placeholder="Your phone number"
        />
      </FormField>
      <FormField label="Requirement" id="enquiry-req" error={errors.requirement}>
        <textarea
          id="enquiry-req"
          rows={4}
          value={form.requirement}
          onChange={(e) => setForm((f) => ({ ...f, requirement: e.target.value }))}
          className="field-input resize-y min-h-[120px]"
          placeholder="Tell us about your AV requirement"
        />
      </FormField>
      <Button type="submit" variant="green" className="w-full sm:w-auto">
        <Send size={18} aria-hidden />
        Send enquiry on WhatsApp
      </Button>
      <p className="text-xs text-av-night/60">
        No server involved — your message opens in WhatsApp to {contact.whatsapp} (tap Send there to deliver).
      </p>
    </form>
  )
}

function FormField({ label, id, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-av-night/80 mb-2">
        {label}
      </label>
      {children}
      {error ? (
        <p className="mt-1.5 text-sm text-av-red" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}