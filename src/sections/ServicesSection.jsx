import ScrollReveal from '../components/ScrollReveal'
import SectionHeading from '../components/SectionHeading'
import { services } from '../data/content'
import { Headphones, Package, Settings, Truck, Wrench, FileCheck } from 'lucide-react'

const icons = [Package, Settings, Wrench, Headphones, Truck, FileCheck]

export default function ServicesSection() {
  return (
    <section id="services" data-nav-surface="light" className="section-pad pro-surface-light">
      <ScrollReveal className="pro-container">
        <SectionHeading title={services.heading} eyebrow="What we offer" light />
        <ul className="pro-service-grid">
          {services.items.map((item, idx) => {
            const Icon = icons[idx] ?? Package
            return (
              <li key={item.num} data-reveal data-reveal-delay={String(0.04 + idx * 0.05)} className="pro-card pro-card-pad h-full flex flex-col">
                <div className="flex items-start justify-between gap-4 mb-5 pb-5 border-b border-av-surface-muted">
                  <span className="display-heading text-xl text-av-night/40">{item.num}</span>
                  <span className="inline-flex p-2.5 rounded-md bg-av-surface text-av-blue">
                    <Icon size={22} strokeWidth={1.5} aria-hidden />
                  </span>
                </div>
                <h3 className="display-heading text-xl sm:text-2xl text-av-night mb-3">{item.title}</h3>
                <p className="pro-body-copy text-sm sm:text-base mt-auto">{item.text}</p>
              </li>
            )
          })}
        </ul>
      </ScrollReveal>
    </section>
  )
}