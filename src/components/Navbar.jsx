import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { branding, contact, navLinks, site } from '../data/content'
import { useNavSurface } from '../hooks/useNavSurface'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const surface = useNavSurface()
  const isLight = surface === 'light'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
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

  const primaryPhone = contact.phones.find((p) => p.primary) ?? contact.phones[0]

  const shell =
    scrolled || open
      ? isLight
        ? 'bg-white/90 backdrop-blur-md border-b border-av-surface-muted shadow-sm'
        : 'bg-av-night/95 backdrop-blur-md border-b border-white/5'
      : isLight
        ? 'bg-white/40 backdrop-blur-sm'
        : 'bg-transparent'

  const linkClass = isLight
    ? 'text-av-night/70 hover:text-av-blue'
    : 'text-av-gray-light hover:text-av-blue'
  const phoneClass = isLight ? 'text-av-night hover:text-av-blue' : 'text-av-white hover:text-av-blue'
  const menuIcon = isLight ? 'text-av-night' : 'text-av-white'

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${shell}`}>
      <div className="container-av flex items-center justify-between h-16 md:h-[4.5rem] px-4 sm:px-6 lg:px-8">
        <a href="#hero" className="flex items-center gap-3 min-h-11 min-w-11 shrink-0" aria-label={site.name}>
          <img src={branding.logo} alt={branding.logoAlt} className="h-8 md:h-9 w-auto" width={200} height={40} />
        </a>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
          {navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`} className={`px-3 py-2 text-sm transition-colors rounded-sm ${linkClass}`}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a href={`tel:${primaryPhone.tel}`} className={`text-sm font-medium transition-colors min-h-11 inline-flex items-center px-3 ${phoneClass}`}>
            {primaryPhone.display}
          </a>
          <a
            href="#contact"
            className="inline-flex items-center min-h-11 px-5 text-sm font-semibold bg-av-blue text-av-night rounded-full hover:bg-av-night hover:text-white transition-colors"
          >
            Send enquiry
          </a>
        </div>

        <button
          type="button"
          className={`lg:hidden min-h-11 min-w-11 inline-flex items-center justify-center ${menuIcon}`}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <LinkPanel open={open} onClose={() => setOpen(false)} />
    </header>
  )
}

function LinkPanel({ open, onClose }) {
  return (
    <div
      id="mobile-nav"
      className={`lg:hidden fixed inset-0 top-16 bg-av-night/98 backdrop-blur-lg transition-opacity duration-300 ${
        open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      aria-hidden={!open}
    >
      <nav className="flex flex-col p-6 gap-1 overflow-y-auto max-h-[calc(100dvh-4rem)] pb-28" aria-label="Mobile">
        {navLinks.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            onClick={onClose}
            className="min-h-11 flex items-center px-4 text-lg text-av-white border-b border-white/5 hover:text-av-blue"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </div>
  )
}