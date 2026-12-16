import { forwardRef, useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { branding, contact, navLinks, site } from '../data/content'
import { useActiveSection } from '../hooks/useActiveSection'
import { useNavSurface } from '../hooks/useNavSurface'

const PRIMARY_IDS = ['about', 'process', 'services', 'solutions', 'contact']
const MORE_IDS = ['rooms', 'industries', 'why-us', 'clients', 'support']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const surface = useNavSurface()
  const isLight = surface === 'light'
  const panelRef = useRef(null)
  const moreRef = useRef(null)

  const sectionIds = useMemo(() => navLinks.map((l) => l.id), [])
  const activeId = useActiveSection(sectionIds)

  const primaryLinks = useMemo(() => navLinks.filter((l) => PRIMARY_IDS.includes(l.id)), [])
  const moreLinks = useMemo(() => navLinks.filter((l) => MORE_IDS.includes(l.id)), [])
  const moreContainsActive = MORE_IDS.includes(activeId)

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

  useEffect(() => {
    if (!moreOpen) return
    const onDoc = (e) => {
      if (moreRef.current && !moreRef.current.contains(e.target)) setMoreOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setMoreOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [moreOpen])

  useGSAP(
    () => {
      if (!panelRef.current) return
      const links = panelRef.current.querySelectorAll('.mobile-nav-link')
      const mm = gsap.matchMedia()
      mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
        if (open) {
          gsap.fromTo(links, { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.35, stagger: 0.03, ease: 'power3.out' })
        } else {
          gsap.set(links, { opacity: 1, x: 0, clearProps: 'opacity,transform' })
        }
      })
      return () => mm.revert()
    },
    { dependencies: [open] },
  )

  const primaryPhone = contact.phones.find((p) => p.primary) ?? contact.phones[0]
  const shell = scrolled || open ? (isLight ? 'pro-nav-shell is-scrolled' : 'pro-nav-shell is-scrolled-dark') : 'pro-nav-shell'

  const linkClass = isLight ? 'text-av-night/72 hover:text-av-night' : 'text-av-gray-light hover:text-white'
  const activeClass = isLight ? '!text-av-night font-semibold' : '!text-white font-semibold'

  const navLinkClass = (id) =>
    `nav-desktop-link px-2.5 xl:px-3 py-2 text-[0.75rem] xl:text-[0.8125rem] font-medium tracking-wide transition-colors rounded-md ${linkClass} ${
      activeId === id ? `is-active ${activeClass}` : ''
    }`

  return (
    <>
    <header className={`fixed top-0 inset-x-0 z-[60] ${open ? 'pro-nav-shell is-scrolled-dark' : shell}`}>
      <div className="pro-container flex items-center justify-between h-[4.25rem] lg:h-[4.75rem] gap-3 lg:gap-4">
        <a href="#hero" className="flex items-center shrink-0 min-h-11" aria-label={site.name}>
          <img
            src={branding.logo}
            alt={branding.logoAlt}
            className="h-7 sm:h-8 w-auto max-w-[min(200px,46vw)] object-contain object-left"
            width={200}
            height={40}
          />
        </a>

        <nav className="hidden lg:flex items-center gap-0.5 flex-1 justify-center min-w-0" aria-label="Primary">
          {primaryLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`} className={navLinkClass(link.id)}>
              {link.label}
            </a>
          ))}

          <div ref={moreRef} className="relative">
            <button
              type="button"
              className={`nav-desktop-link inline-flex items-center gap-1 px-2.5 xl:px-3 py-2 text-[0.75rem] xl:text-[0.8125rem] font-medium tracking-wide transition-colors rounded-md ${linkClass} ${
                moreContainsActive ? `is-active ${activeClass}` : ''
              }`}
              aria-expanded={moreOpen}
              aria-haspopup="true"
              onClick={() => setMoreOpen((v) => !v)}
            >
              More
              <ChevronDown size={14} className={`transition-transform ${moreOpen ? 'rotate-180' : ''}`} aria-hidden />
            </button>
            <div
              className={`absolute left-1/2 -translate-x-1/2 top-full pt-2 min-w-[12.5rem] transition-[opacity,transform] duration-200 ${
                moreOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-1 pointer-events-none'
              }`}
              role="menu"
            >
              <div className="rounded-lg border border-av-surface-muted bg-white shadow-[0_20px_50px_-24px_rgba(11,15,20,0.35)] py-1.5">
                {moreLinks.map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    role="menuitem"
                    className={`block px-4 py-2.5 text-sm text-av-night/80 hover:bg-av-surface hover:text-av-night ${activeId === link.id ? 'font-semibold text-av-blue bg-av-surface/80' : ''}`}
                    onClick={() => setMoreOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </nav>

        <div className="hidden lg:flex items-center gap-3 xl:gap-5 shrink-0">
          <a
            href={`tel:${primaryPhone.tel}`}
            className={`hidden xl:inline-flex text-sm font-medium min-h-11 items-center ${linkClass}`}
          >
            {primaryPhone.display}
          </a>
          <a href="#contact" className="btn-magnetic inline-flex items-center min-h-11 px-4 xl:px-6 text-sm font-semibold bg-av-blue text-av-night rounded-md hover:bg-av-night hover:text-white">
            Send enquiry
          </a>
        </div>

        <button
          type="button"
          className={`lg:hidden min-h-11 min-w-11 inline-flex items-center justify-center rounded-md tap-active ${
            open ? 'text-white' : isLight ? 'text-av-night' : 'text-white'
          }`}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

    </header>

    <LinkPanel ref={panelRef} open={open} activeId={activeId} onClose={() => setOpen(false)} />
    </>
  )
}

const LinkPanel = forwardRef(function LinkPanel({ open, activeId, onClose }, ref) {
  return (
    <div
      ref={ref}
      id="mobile-nav"
      className={`lg:hidden fixed inset-0 z-[55] transition-[visibility,opacity] duration-300 ${
        open ? 'visible opacity-100 pointer-events-auto' : 'invisible opacity-0 pointer-events-none'
      }`}
      aria-hidden={!open}
    >
      <button
        type="button"
        className="absolute inset-0 bg-av-night/85 backdrop-blur-sm"
        aria-label="Close menu"
        tabIndex={open ? 0 : -1}
        onClick={onClose}
      />
      <nav
        className="relative z-[1] pro-container pt-[calc(4.25rem+0.75rem)] pb-[calc(1rem+env(safe-area-inset-bottom))] max-h-[100dvh] overflow-y-auto"
        aria-label="Mobile"
      >
        <div className="flex flex-col gap-0 rounded-lg border border-white/10 bg-av-night overflow-hidden shadow-[0_24px_80px_-20px_rgba(0,0,0,0.65)]">
        {navLinks.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            onClick={onClose}
            className={`mobile-nav-link min-h-12 flex items-center px-4 text-base border-b border-white/10 hover:bg-white/5 hover:text-av-blue ${
              activeId === link.id ? 'text-av-blue font-semibold' : 'text-white'
            }`}
          >
            {link.label}
          </a>
        ))}
        <a
          href="#contact"
          onClick={onClose}
          className="mobile-nav-link m-4 min-h-12 flex items-center justify-center rounded-md bg-av-blue text-av-night font-semibold shrink-0"
        >
          Send enquiry
        </a>
        </div>
      </nav>
    </div>
  )
})