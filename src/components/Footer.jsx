import { branding, contact, navLinks, site } from '../data/content'

export default function Footer() {
  const year = 2026

  return (
    <footer data-nav-surface="dark" className="band-dark border-t border-white/10 pb-28 lg:pb-10 pt-10">
      <div className="container-av px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-8">
        <div>
          <img src={branding.logo} alt={branding.logoAlt} className="h-8 mb-4" width={180} height={36} loading="lazy" />
          <p className="text-sm text-av-gray">{site.tagline}</p>
        </div>
        <nav aria-label="Footer">
          <p className="display-heading text-sm text-av-white mb-3">Navigate</p>
          <ul className="grid grid-cols-2 gap-2 text-sm text-av-gray-light">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} className="hover:text-av-blue min-h-11 inline-flex items-center">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="text-sm text-av-gray-light">
          <p className="display-heading text-sm text-av-white mb-3">Mumbai</p>
          <p>
            {contact.address.line1}
            <br />
            {contact.address.line3}
          </p>
          <p className="mt-3">
            <a href={`tel:${contact.phones[0].tel}`} className="hover:text-av-blue">
              {contact.phones[0].display}
            </a>
            {' · '}
            <a href={`mailto:${contact.email}`} className="hover:text-av-blue">
              {contact.email}
            </a>
          </p>
        </div>
      </div>
      <p className="container-av px-4 sm:px-6 lg:px-8 mt-10 text-xs text-av-gray">
        © {year} {site.name}. {site.allIndiaBadge}.
      </p>
    </footer>
  )
}