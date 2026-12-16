import { Mail, MapPin, Phone } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import SectionHeading from '../components/SectionHeading'
import EnquiryForm from '../components/EnquiryForm'
import { contact, site } from '../data/content'

export default function ContactSection() {
  return (
    <section id="contact" data-nav-surface="light" className="section-pad pro-surface-white pb-28 lg:pb-24">
      <ScrollReveal className="pro-container">
        <SectionHeading title={site.closingHeadline} subtitle={site.tagline} light eyebrow="Contact" align="center" />
        <div className="pro-split pro-split--50 gap-10 lg:gap-14 mt-2 items-start">
          <div data-reveal className="space-y-7">
            <p className="display-heading text-xl text-av-night">{site.name}</p>
            <address className="not-italic flex gap-3 pro-body-copy">
              <MapPin className="shrink-0 text-av-blue mt-1" size={20} aria-hidden />
              <span>
                {contact.address.line1}
                <br />
                {contact.address.line2}
                <br />
                {contact.address.line3}
              </span>
            </address>
            <ul className="space-y-2 border-t border-av-surface-muted pt-6">
              {contact.phones.map((phone) => (
                <li key={phone.tel}>
                  <a
                    href={`tel:${phone.tel}`}
                    className="inline-flex items-center gap-3 min-h-11 text-av-night font-medium hover:text-av-blue transition-colors"
                  >
                    <Phone size={18} className="text-av-green" aria-hidden />
                    {phone.display}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-3 min-h-11 text-av-night font-medium hover:text-av-blue transition-colors break-all"
                >
                  <Mail size={18} className="text-av-blue" aria-hidden />
                  {contact.email}
                </a>
              </li>
            </ul>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-av-green">{site.allIndiaBadge}</p>
          </div>
          <div data-reveal data-reveal-delay="0.1" className="pro-card pro-card-pad rounded-lg">
            <h3 className="display-heading text-xl sm:text-2xl mb-6 text-av-night">Send enquiry</h3>
            <EnquiryForm />
          </div>
        </div>
      </ScrollReveal>
    </section>
  )
}