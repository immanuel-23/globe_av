import { forwardRef, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Menu, X } from 'lucide-react'
import { branding, contact, navLinks, site } from '../data/content'
import { useNavSurface } from '../hooks/useNavSurface'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const surface = useNavSurface()
  const isLight = surface === 'light'
  const panelRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useGSAP(
    () => {
      if (!panelRef.current) return
      const links = panelRef.current.querySelectorAll('.mobile-nav-link')
      const mm = gsap.matchMedia()
      mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
        if (open) {
          gsap.fromTo(links, { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.35, stagger: 0.03, ease: 'power3.out' })
        }
      })
      return () => mm.revert()
    },
    { dependencies: [open] },
  )

  const primaryPhone = contact.phones.find((p) => p.primary) ?? contact.phones[0]
  const shell = scrolled || open ? (isLight ? 'pro-nav-shell is-scrolled' : 'pro-nav-shell is-scrolled-dark') : 'pro-nav-shell'

  const linkClass = isLight ? 'text-av-night/72 hover:text-av-night' : 'text-av-gray-light hover:text-white'

  return (
    <header className={`fixed top-0 inset-x-0 z-50 ${shell}`}>
      <div className="pro-container flex items-center justify-between h-[4.25rem] lg:h-[4.75rem] gap-4">
        <a href="#hero" className="flex items-center shrink-0 min-h-11" aria-label={site.name}>
          <img
            src={branding.logo}
            alt={branding.logoAlt}
            className="h-7 sm:h-8 w-auto max-w-[min(200px,46vw)] object-contain object-left"
            width={200}
            height={40}
          />
        </a>

        <nav className="hidden lg:flex items-center gap-0.5 flex-1 justify-center max-w-3xl mx-4" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`nav-desktop-link px-3 py-2 text-[0.8125rem] font-medium tracking-wide transition-colors rounded-md ${linkClass}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-5 shrink-0">
          <a href={`tel:${primaryPhone.tel}`} className={`text-sm font-medium min-h-11 inline-flex items-center ${linkClass}`}>
            {primaryPhone.display}
          </a>
          <a href="#contact" className="btn-magnetic inline-flex items-center min-h-11 px-6 text-sm font-semibold bg-av-blue text-av-night rounded-md hover:bg-av-night hover:text-white">
            Send enquiry
          </a>
        </div>

        <button
          type="button"
          className={`lg:hidden min-h-11 min-w-11 inline-flex items-center justify-center rounded-md tap-active ${isLight ? 'text-av-night' : 'text-white'}`}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <LinkPanel ref={panelRef} open={open} onClose={() => setOpen(false)} />
    </header>
  )
}

const LinkPanel = forwardRef(function LinkPanel({ open, onClose }, ref) {
  return (
    <div
      ref={ref}
      id="mobile-nav"
      className={`lg:hidden fixed inset-0 top-[4.25rem] bg-av-night/98 backdrop-blur-md transition-opacity duration-300 ${
        open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      aria-hidden={!open}
    >
      <nav className="pro-container flex flex-col gap-1 py-6 overflow-y-auto max-h-[calc(100dvh-4.25rem)] pb-32" aria-label="Mobile">
        {navLinks.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            onClick={onClose}
            className="mobile-nav-link min-h-12 flex items-center px-3 text-base text-white/90 border-b border-white/5 hover:text-av-blue"
          >
            {link.label}
          </a>
        ))}
        <a
          href="#contact"
          onClick={onClose}
          className="mobile-nav-link mt-6 min-h-12 flex items-center justify-center rounded-md bg-av-blue text-av-night font-semibold"
        >
          Send enquiry
        </a>
      </nav>
    </div>
  )
})