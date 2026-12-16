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
    <section id="industries" data-nav-surface="light" className="section-pad pro-surface-light">
      <ScrollReveal className="pro-container">
        <SectionHeading title={industries.heading} subtitle={industries.tagline} eyebrow="Sectors" align="center" light />
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {industries.items.map((item, i) => {
            const Icon = sectorIcons[item.title] ?? Building2
            return (
              <li
                key={item.title}
                data-reveal
                data-reveal-delay={String(0.04 + i * 0.04)}
                className={`pro-card pro-card-pad h-full ${i === 2 || i === 3 ? 'lg:col-span-2 lg:flex lg:items-start lg:gap-5' : ''}`}
              >
                <Icon className={`text-av-blue mb-3 shrink-0 ${i === 2 || i === 3 ? 'lg:mb-0' : ''}`} size={28} aria-hidden />
                <div>
                  <h3 className="display-heading text-lg text-av-night mb-2">{item.title}</h3>
                  <p className="pro-body-copy text-sm">{item.text}</p>
                </div>
              </li>
            )
          })}
        </ul>

        <div data-reveal data-reveal-delay="0.12" className="mt-16 pro-card-dark pro-card-pad !rounded-lg text-white">
          <h3 className="pro-title text-white text-2xl sm:text-3xl">{beyondWorkplace.heading}</h3>
          <span className="pro-title-rule bg-gradient-to-r from-av-green to-av-blue" aria-hidden />
          <p className="pro-body-copy-dark mt-5 max-w-2xl">{beyondWorkplace.intro}</p>
          <ul className="grid md:grid-cols-3 gap-6 mt-8 pt-8 border-t border-white/10">
            {beyondWorkplace.items.map((item) => (
              <li key={item.num} className="border-l border-av-green/80 pl-4">
                <span className="pro-eyebrow text-av-green mb-2 !text-[0.65rem]">{item.num}</span>
                <h4 className="display-heading text-xl mt-1 mb-2">{item.title}</h4>
                <p className="pro-body-copy-dark text-sm">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </ScrollReveal>
    </section>
  )
}