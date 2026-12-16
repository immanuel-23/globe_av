import ScrollReveal from '../components/ScrollReveal'
import SectionHeading from '../components/SectionHeading'
import { beyondWorkplace, industries } from '../data/content'
import {
  Building2,
  GraduationCap,
  HeartPulse,
  Hotel,
  Landmark,
  Library,
  Home,
  Briefcase,
} from 'lucide-react'

const sectorIcons = {
  Corporate: Briefcase,
  Education: GraduationCap,
  Healthcare: HeartPulse,
  'Hotels & Resorts': Hotel,
  Government: Landmark,
  'Semi-Government': Building2,
  Institutional: Library,
  Residential: Home,
}

export default function IndustriesSection() {
  return (
    <section id="industries" data-nav-surface="light" className="section-pad band-light-muted">
      <ScrollReveal className="container-av">
        <SectionHeading title={industries.heading} subtitle={industries.tagline} eyebrow="Sectors" align="center" light />
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {industries.items.map((item, i) => {
            const Icon = sectorIcons[item.title] ?? Building2
            return (
              <li
                key={item.title}
                data-reveal
                data-reveal-delay={String(0.04 + i * 0.05)}
                className={`card-elevated p-5 ${i === 2 || i === 3 ? 'lg:col-span-2 lg:flex lg:items-center lg:gap-6' : ''}`}
              >
                <Icon className={`text-av-blue mb-3 ${i === 2 || i === 3 ? 'lg:mb-0 shrink-0' : ''}`} size={32} aria-hidden />
                <div>
                  <h3 className="display-heading text-xl text-av-night mb-2">{item.title}</h3>
                  <p className="text-sm text-av-night/70">{item.text}</p>
                </div>
              </li>
            )
          })}
        </ul>

        <div
          data-reveal
          data-reveal-delay="0.15"
          className="mt-16 rounded-2xl border border-av-night/10 bg-av-night text-white p-6 md:p-10 shadow-xl"
        >
          <h3 className="display-heading text-2xl md:text-3xl mb-2">{beyondWorkplace.heading}</h3>
          <p className="text-av-gray-light mb-6 max-w-2xl">{beyondWorkplace.intro}</p>
          <ul className="grid md:grid-cols-3 gap-6">
            {beyondWorkplace.items.map((item) => (
              <li key={item.num} className="border-l-2 border-av-green pl-4">
                <span className="text-av-green font-bold text-sm">{item.num}</span>
                <h4 className="display-heading text-2xl mt-1 mb-2">{item.title}</h4>
                <p className="text-av-gray-light text-sm leading-relaxed">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </ScrollReveal>
    </section>
  )
}