import { Mail, MapPin, Phone } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import SectionHeading from '../components/SectionHeading'
import EnquiryForm from '../components/EnquiryForm'
import { contact, site } from '../data/content'

export default function ContactSection() {
  return (
    <section id="contact" data-nav-surface="light" className="section-pad band-light pb-28 lg:pb-24">
      <ScrollReveal className="container-av">
        <SectionHeading
          title={site.closingHeadline}
          subtitle={site.tagline}
          light
          eyebrow="Contact"
          align="center"
        />
        <div className="grid lg:grid-cols-5 gap-10 lg:gap-12 mt-4">
          <div data-reveal className="lg:col-span-2 space-y-6">
            <p className="font-semibold text-lg">{site.name}</p>
            <address className="not-italic text-av-night/80 leading-relaxed">
              <div className="flex gap-3">
                <MapPin className="shrink-0 text-av-blue mt-1" size={20} aria-hidden />
                <span>
                  {contact.address.line1}
                  <br />
                  {contact.address.line2}
                  <br />
                  {contact.address.line3}
                </span>
              </div>
            </address>
            <ul className="space-y-3">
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
            <p className="text-sm font-semibold text-av-green tracking-wide">{site.allIndiaBadge}</p>
          </div>
          <div data-reveal data-reveal-delay="0.1" className="lg:col-span-3 card-elevated p-6 md:p-8">
            <h3 className="display-heading text-2xl mb-6">Send enquiry</h3>
            <EnquiryForm />
          </div>
        </div>
      </ScrollReveal>
    </section>
  )
}