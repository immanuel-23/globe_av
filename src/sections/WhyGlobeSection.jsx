import ScrollReveal from '../components/ScrollReveal'
import SectionHeading from '../components/SectionHeading'
import { whyGlobe } from '../data/content'

export default function WhyGlobeSection() {
  return (
    <section id="why-us" data-nav-surface="light" className="section-pad band-light-muted mesh-light">
      <ScrollReveal className="container-av">
        <SectionHeading title={whyGlobe.heading} light eyebrow="Our difference" />
        <div className="grid md:grid-cols-2 gap-px bg-av-surface-muted rounded-sm overflow-hidden border border-av-surface-muted">
          {whyGlobe.items.map((item, i) => (
            <article
              key={item.num}
              data-reveal
              data-reveal-delay={String(0.05 + i * 0.06)}
              className={`bg-white p-6 md:p-8 ${i === 0 ? 'md:col-span-2 md:flex md:gap-10 md:items-center' : ''}`}
            >
              <p className="display-heading text-3xl text-av-blue mb-2">{item.num}</p>
              <div>
                <h3 className="display-heading text-2xl text-av-night mb-3">{item.title}</h3>
                <p className="text-av-night/75 leading-relaxed">{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </ScrollReveal>
    </section>
  )
}