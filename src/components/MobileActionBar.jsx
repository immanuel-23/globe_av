import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { MessageCircle, Phone } from 'lucide-react'
import { contact } from '../data/content'

export default function MobileActionBar() {
  const bar = useRef(null)
  const primaryPhone = contact.phones.find((p) => p.primary) ?? contact.phones[0]
  const wa = `https://wa.me/${contact.whatsapp.replace('+', '')}`

  useGSAP(
    () => {
      const mm = gsap.matchMedia(bar)
      mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(bar.current, { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, delay: 0.6, ease: 'power3.out' })
      })
      return () => mm.revert()
    },
    { scope: bar },
  )

  return (
    <div
      ref={bar}
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-2 gap-px bg-av-night-soft/95 backdrop-blur-md border-t border-white/10 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-8px_30px_rgba(11,15,20,0.15)]"
      role="group"
      aria-label="Quick contact"
    >
      <a
        href={`tel:${primaryPhone.tel}`}
        className="tap-active flex items-center justify-center gap-2 min-h-14 bg-av-night-card text-av-white font-semibold text-sm"
      >
        <Phone size={20} className="text-av-blue" aria-hidden />
        Call us
      </a>
      <a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        className="tap-active flex items-center justify-center gap-2 min-h-14 bg-av-green text-av-white font-semibold text-sm"
      >
        <MessageCircle size={20} aria-hidden />
        WhatsApp
      </a>
    </div>
  )
}