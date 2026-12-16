import ScrollReveal from '../components/ScrollReveal'
import SectionHeading from '../components/SectionHeading'
import { whyGlobe } from '../data/content'

export default function WhyGlobeSection() {
  return (
    <section id="why-us" data-nav-surface="light" className="section-pad pro-surface-white">
      <ScrollReveal className="pro-container">
        <SectionHeading title={whyGlobe.heading} light eyebrow="Our difference" />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {whyGlobe.items.map((item, i) => (
            <article
              key={item.num}
              data-reveal
              data-reveal-delay={String(0.04 + i * 0.05)}
              className={`pro-card pro-card-pad h-full ${i === 0 ? 'md:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-[auto_1fr] lg:gap-8 lg:items-center' : ''}`}
            >
              <p className="display-heading text-2xl text-av-blue mb-3 lg:mb-0">{item.num}</p>
              <div>
                <h3 className="display-heading text-xl sm:text-2xl text-av-night mb-3">{item.title}</h3>
                <p className="pro-body-copy">{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </ScrollReveal>
    </section>
  )
}