import { branding, contact, navLinks, site } from '../data/content'

export default function Footer() {
  const year = 2026

  return (
    <footer data-nav-surface="dark" className="pro-surface-dark border-t border-white/10 pb-28 lg:pb-12 pt-14 lg:pt-16">
      <div className="pro-container">
        <div className="pro-footer-grid">
          <div className="lg:col-span-4">
            <div className="inline-flex rounded-md border border-white/10 bg-white px-3 py-2 mb-5">
              <img src={branding.logo} alt={branding.logoAlt} className="h-8 w-auto max-w-[180px] object-contain" width={180} height={36} loading="lazy" />
            </div>
            <p className="pro-body-copy-dark max-w-sm">{site.tagline}</p>
            <p className="mt-4 text-xs font-semibold tracking-wide text-av-green uppercase">{site.allIndiaBadge}</p>
          </div>

          <nav className="lg:col-span-3" aria-label="Footer">
            <p className="display-heading text-xs tracking-[0.18em] text-white/90 mb-4">Navigate</p>
            <ul className="space-y-1 text-sm text-av-gray-light">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className="hover:text-av-blue min-h-10 inline-flex items-center transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-5 text-sm text-av-gray-light">
            <p className="display-heading text-xs tracking-[0.18em] text-white/90 mb-4">Contact</p>
            <address className="not-italic leading-relaxed">
              {contact.address.line1}
              <br />
              {contact.address.line2}
              <br />
              {contact.address.line3}
            </address>
            <p className="mt-4 flex flex-col sm:flex-row sm:flex-wrap gap-x-4 gap-y-2">
              {contact.phones.map((phone) => (
                <a key={phone.tel} href={`tel:${phone.tel}`} className="hover:text-av-blue transition-colors font-medium text-white/90">
                  {phone.display}
                </a>
              ))}
              <a href={`mailto:${contact.email}`} className="hover:text-av-blue transition-colors break-all">
                {contact.email}
              </a>
            </p>
          </div>
        </div>

        <p className="mt-12 pt-6 border-t border-white/10 text-xs text-av-gray">
          © {year} {site.name}. {site.allIndiaBadge}.
        </p>
      </div>
    </footer>
  )
}