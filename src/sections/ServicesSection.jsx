import ScrollReveal from '../components/ScrollReveal'
import SectionHeading from '../components/SectionHeading'
import { services } from '../data/content'
import { Headphones, Package, Settings, Truck, Wrench, FileCheck } from 'lucide-react'

const icons = [Package, Settings, Wrench, Headphones, Truck, FileCheck]

export default function ServicesSection() {
  return (
    <section id="services" data-nav-surface="light" className="section-pad band-light-muted mesh-light relative overflow-hidden">
      <ScrollReveal className="container-av relative">
        <SectionHeading title={services.heading} eyebrow="What we offer" light />
        <ul className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6">
          {services.items.map((item, idx) => {
            const Icon = icons[idx] ?? Package
            const offset = idx % 3 === 1 ? 'xl:translate-y-6' : idx % 3 === 2 ? 'xl:-translate-y-2' : ''
            return (
              <li
                key={item.num}
                data-reveal
                data-reveal-delay={String(0.05 + idx * 0.06)}
                className={`card-elevated group p-6 md:p-7 ${offset}`}
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <span className="display-heading text-2xl text-av-green">{item.num}</span>
                  <span className="p-2 rounded-xl bg-av-blue/10 text-av-blue">
                    <Icon size={24} strokeWidth={1.5} aria-hidden />
                  </span>
                </div>
                <h3 className="display-heading text-2xl text-av-night mb-3">{item.title}</h3>
                <p className="text-sm md:text-base text-av-night/70 leading-relaxed">{item.text}</p>
              </li>
            )
          })}
        </ul>
      </ScrollReveal>
    </section>
  )
}