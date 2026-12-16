import { MessageCircle, Phone } from 'lucide-react'
import { contact } from '../data/content'

export default function MobileActionBar() {
  const primaryPhone = contact.phones.find((p) => p.primary) ?? contact.phones[0]
  const wa = `https://wa.me/${contact.whatsapp.replace('+', '')}`

  return (
    <div
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-2 gap-px bg-av-night-soft border-t border-white/10 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
      role="group"
      aria-label="Quick contact"
    >
      <a
        href={`tel:${primaryPhone.tel}`}
        className="flex items-center justify-center gap-2 min-h-[3.25rem] bg-av-night-card text-av-white font-semibold text-sm active:bg-av-night-soft"
      >
        <Phone size={18} className="text-av-blue" aria-hidden />
        Call us
      </a>
      <a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 min-h-[3.25rem] bg-av-green text-av-white font-semibold text-sm active:opacity-90"
      >
        <MessageCircle size={18} aria-hidden />
        WhatsApp
      </a>
    </div>
  )
}